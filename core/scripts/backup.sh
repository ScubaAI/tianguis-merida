#!/bin/bash

# Tianguis Bitcoin Mérida - Backup Script
# Este script crea backups de la base de datos y configuraciones

set -e

echo "🌽 Iniciando backup de Tianguis Bitcoin Mérida..."

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para imprimir mensajes
print_status() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

# Configuración
PROJECT_DIR="/opt/tianguis-bitcoin-merida"
BACKUP_DIR="$PROJECT_DIR/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_NAME="tianguis-backup-$DATE"
RETENTION_DAYS=${BACKUP_RETENTION_DAYS:-30}

# Crear directorio de backups si no existe
mkdir -p $BACKUP_DIR

# Función para crear backup
create_backup() {
    print_status "Creando backup: $BACKUP_NAME"
    
    # Crear directorio temporal para el backup
    TEMP_DIR="/tmp/$BACKUP_NAME"
    mkdir -p $TEMP_DIR
    
    # Backup de la base de datos PostgreSQL
    print_status "Respaldando base de datos PostgreSQL..."
    docker-compose exec -T db pg_dump -U $POSTGRES_USER $POSTGRES_DB > $TEMP_DIR/database.sql
    
    # Backup de configuraciones
    print_status "Respaldando configuraciones..."
    cp -r $PROJECT_DIR/.env $TEMP_DIR/ 2>/dev/null || print_warning "Archivo .env no encontrado"
    cp -r $PROJECT_DIR/core/relay/config.toml $TEMP_DIR/relay-config.toml 2>/dev/null || print_warning "Configuración del relay no encontrada"
    cp -r $PROJECT_DIR/core/lnbits/config/lnbits.env $TEMP_DIR/lnbits-config.env 2>/dev/null || print_warning "Configuración de LNbits no encontrada"
    cp -r $PROJECT_DIR/core/proxy/Caddyfile $TEMP_DIR/Caddyfile 2>/dev/null || print_warning "Configuración del proxy no encontrada"
    
    # Backup de datos del relay
    print_status "Respaldando datos del relay..."
    docker-compose exec -T relay tar czf - /var/lib/relay > $TEMP_DIR/relay-data.tar.gz 2>/dev/null || print_warning "No se pudo respaldar datos del relay"
    
    # Backup de datos de LNbits
    print_status "Respaldando datos de LNbits..."
    docker-compose exec -T lnbits tar czf - /app/data > $TEMP_DIR/lnbits-data.tar.gz 2>/dev/null || print_warning "No se pudo respaldar datos de LNbits"
    
    # Crear archivo comprimido del backup
    print_status "Comprimiendo backup..."
    cd /tmp
    tar czf $BACKUP_DIR/$BACKUP_NAME.tar.gz $BACKUP_NAME/
    
    # Limpiar directorio temporal
    rm -rf $TEMP_DIR
    
    print_status "Backup creado: $BACKUP_DIR/$BACKUP_NAME.tar.gz"
}

# Función para subir backup a S3 (opcional)
upload_to_s3() {
    if [ -n "$BACKUP_S3_BUCKET" ] && [ -n "$BACKUP_S3_ACCESS_KEY" ] && [ -n "$BACKUP_S3_SECRET_KEY" ]; then
        print_status "Subiendo backup a S3..."
        
        # Instalar AWS CLI si no está instalado
        if ! command -v aws &> /dev/null; then
            print_status "Instalando AWS CLI..."
            apt-get update && apt-get install -y awscli
        fi
        
        # Configurar AWS CLI
        aws configure set aws_access_key_id $BACKUP_S3_ACCESS_KEY
        aws configure set aws_secret_access_key $BACKUP_S3_SECRET_KEY
        aws configure set default.region $BACKUP_S3_REGION
        
        # Subir backup a S3
        aws s3 cp $BACKUP_DIR/$BACKUP_NAME.tar.gz s3://$BACKUP_S3_BUCKET/backups/
        
        print_status "Backup subido a S3: s3://$BACKUP_S3_BUCKET/backups/$BACKUP_NAME.tar.gz"
    else
        print_warning "Configuración de S3 no encontrada, saltando subida a S3"
    fi
}

# Función para limpiar backups antiguos
cleanup_old_backups() {
    print_status "Limpiando backups antiguos (más de $RETENTION_DAYS días)..."
    
    find $BACKUP_DIR -name "tianguis-backup-*.tar.gz" -type f -mtime +$RETENTION_DAYS -delete
    
    print_status "Limpieza completada"
}

# Función para verificar integridad del backup
verify_backup() {
    print_status "Verificando integridad del backup..."
    
    if tar tzf $BACKUP_DIR/$BACKUP_NAME.tar.gz > /dev/null 2>&1; then
        print_status "Backup verificado correctamente"
        return 0
    else
        print_error "El backup está corrupto"
        return 1
    fi
}

# Función para mostrar resumen
show_summary() {
    echo ""
    echo "=========================================="
    echo "🌽 Backup completado exitosamente!"
    echo "=========================================="
    echo ""
    echo "Archivo: $BACKUP_DIR/$BACKUP_NAME.tar.gz"
    echo "Tamaño: $(du -h $BACKUP_DIR/$BACKUP_NAME.tar.gz | cut -f1)"
    echo "Fecha: $(date)"
    echo ""
    echo "Contenido del backup:"
    echo "  - Base de datos PostgreSQL"
    echo "  - Configuraciones del sistema"
    echo "  - Datos del relay"
    echo "  - Datos de LNbits"
    echo ""
    echo "=========================================="
}

# Ejecutar funciones
create_backup
verify_backup
upload_to_s3
cleanup_old_backups
show_summary
