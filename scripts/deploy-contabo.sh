#!/bin/bash

# Tianguis Bitcoin Mérida - Deploy Script para Contabo
# Este script realiza un deploy completo en un servidor Contabo

set -e

echo "🌽 Iniciando deploy de Tianguis Bitcoin Mérida en Contabo..."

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

# Verificar si se ejecuta como root
if [ "$EUID" -ne 0 ]; then
    print_error "Este script debe ejecutarse como root (sudo)"
    exit 1
fi

# Verificar si existe .env
if [ ! -f ".env" ]; then
    print_error "Archivo .env no encontrado"
    print_warning "Por favor, crea el archivo .env con tus configuraciones"
    print_warning "cp .env.example .env"
    print_warning "nano .env"
    exit 1
fi

# Cargar variables de entorno
source .env

# Verificar variables requeridas
if [ -z "$DOMAIN" ]; then
    print_error "Variable DOMAIN no configurada"
    exit 1
fi

if [ -z "$POSTGRES_PASSWORD" ]; then
    print_error "Variable POSTGRES_PASSWORD no configurada"
    exit 1
fi

# Función para verificar servicios
check_services() {
    print_status "Verificando servicios..."
    
    # Verificar Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker no está instalado"
        exit 1
    fi
    
    # Verificar Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose no está instalado"
        exit 1
    fi
    
    # Verificar Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js no está instalado"
        exit 1
    fi
    
    # Verificar pnpm
    if ! command -v pnpm &> /dev/null; then
        print_error "pnpm no está instalado"
        exit 1
    fi
    
    print_status "Todos los servicios están instalados"
}

# Función para detener servicios existentes
stop_existing_services() {
    print_status "Deteniendo servicios existentes..."
    
    # Detener contenedores si existen
    if [ -f "docker-compose.yml" ]; then
        docker-compose down 2>/dev/null || true
    fi
    
    # Detener procesos de Node.js si existen
    pkill -f "next" 2>/dev/null || true
    pkill -f "node" 2>/dev/null || true
    
    print_status "Servicios existentes detenidos"
}

# Función para actualizar código
update_code() {
    print_status "Actualizando código..."
    
    # Guardar cambios locales si existen
    if git diff --quiet; then
        print_status "No hay cambios locales"
    else
        print_warning "Hay cambios locales, guardando..."
        git stash
    fi
    
    # Actualizar código
    git pull origin main
    
    # Restaurar cambios locales si existen
    if git stash list | grep -q "stash@{0}"; then
        print_warning "Restaurando cambios locales..."
        git stash pop
    fi
    
    print_status "Código actualizado"
}

# Función para instalar dependencias
install_dependencies() {
    print_status "Instalando dependencias..."
    
    # Instalar dependencias del proyecto
    pnpm install
    
    print_status "Dependencias instaladas"
}

# Función para construir servicios Docker
build_docker_services() {
    print_status "Construyendo servicios Docker..."
    
    # Construir imágenes
    docker-compose build --no-cache
    
    print_status "Servicios Docker construidos"
}

# Función para iniciar servicios Docker
start_docker_services() {
    print_status "Iniciando servicios Docker..."
    
    # Iniciar servicios
    docker-compose up -d
    
    # Esperar a que los servicios estén listos
    print_status "Esperando a que los servicios estén listos..."
    sleep 30
    
    # Verificar estado de los servicios
    docker-compose ps
    
    print_status "Servicios Docker iniciados"
}

# Función para construir frontend
build_frontend() {
    print_status "Construyendo frontend..."
    
    # Construir frontend
    pnpm build
    
    print_status "Frontend construido"
}

# Función para iniciar frontend
start_frontend() {
    print_status "Iniciando frontend..."
    
    # Verificar si pm2 está instalado
    if ! command -v pm2 &> /dev/null; then
        print_warning "pm2 no está instalado, instalando..."
        npm install -g pm2
    fi
    
    # Detener proceso existente si existe
    pm2 delete tianguis-frontend 2>/dev/null || true
    
    # Iniciar frontend con pm2
    pm2 start npm --name "tianguis-frontend" -- start
    
    # Guardar configuración de pm2
    pm2 save
    
    # Configurar pm2 para iniciar en boot
    pm2 startup
    
    print_status "Frontend iniciado"
}

# Función para configurar firewall
configure_firewall() {
    print_status "Configurando firewall..."
    
    # Verificar si ufw está instalado
    if ! command -v ufw &> /dev/null; then
        print_warning "ufw no está instalado, instalando..."
        apt-get update
        apt-get install -y ufw
    fi
    
    # Configurar reglas
    ufw allow 22/tcp    # SSH
    ufw allow 80/tcp    # HTTP
    ufw allow 443/tcp   # HTTPS
    ufw allow 8080/tcp  # Relay
    ufw allow 5000/tcp  # LNbits
    
    # Habilitar firewall
    ufw --force enable
    
    print_status "Firewall configurado"
}

# Función para configurar backup automático
configure_backup() {
    print_status "Configurando backup automático..."
    
    # Agregar a crontab
    (crontab -l 2>/dev/null; echo "0 2 * * * $(pwd)/core/scripts/backup.sh") | crontab -
    
    print_status "Backup automático configurado"
}

# Función para configurar monitoreo
configure_monitoring() {
    print_status "Configurando monitoreo..."
    
    # Agregar a crontab
    (crontab -l 2>/dev/null; echo "*/5 * * * * $(pwd)/core/scripts/health-check.sh") | crontab -
    
    print_status "Monitoreo configurado"
}

# Función para verificar deploy
verify_deploy() {
    print_status "Verificando deploy..."
    
    # Verificar servicios Docker
    docker-compose ps
    
    # Verificar frontend
    if curl -f http://localhost:3000 > /dev/null 2>&1; then
        print_status "Frontend está corriendo"
    else
        print_error "Frontend no está corriendo"
        exit 1
    fi
    
    # Verificar relay
    if curl -f http://localhost:8080 > /dev/null 2>&1; then
        print_status "Relay está corriendo"
    else
        print_error "Relay no está corriendo"
        exit 1
    fi
    
    # Verificar LNbits
    if curl -f http://localhost:5000 > /dev/null 2>&1; then
        print_status "LNbits está corriendo"
    else
        print_error "LNbits no está corriendo"
        exit 1
    fi
    
    print_status "Deploy verificado correctamente"
}

# Función para mostrar resumen
show_summary() {
    echo ""
    echo "=========================================="
    echo "🌽 Deploy completado exitosamente!"
    echo "=========================================="
    echo ""
    echo "Servicios:"
    echo "  - Frontend: https://$DOMAIN"
    echo "  - Relay: wss://relay.$DOMAIN"
    echo "  - LNbits: https://lnbits.$DOMAIN"
    echo ""
    echo "Comandos útiles:"
    echo "  - Ver logs: docker-compose logs -f"
    echo "  - Reiniciar: docker-compose restart"
    echo "  - Detener: docker-compose down"
    echo "  - Health check: ./core/scripts/health-check.sh"
    echo "  - Backup: ./core/scripts/backup.sh"
    echo ""
    echo "=========================================="
}

# Ejecutar funciones
check_services
stop_existing_services
update_code
install_dependencies
build_docker_services
start_docker_services
build_frontend
start_frontend
configure_firewall
configure_backup
configure_monitoring
verify_deploy
show_summary
