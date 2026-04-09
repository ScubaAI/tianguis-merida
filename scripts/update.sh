#!/bin/bash

# Tianguis Bitcoin Mérida - Update Script
# Este script actualiza el proyecto a la última versión

set -e

echo "🌽 Iniciando actualización de Tianguis Bitcoin Mérida..."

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

# Función para guardar cambios locales
save_local_changes() {
    print_status "Guardando cambios locales..."
    
    # Verificar si hay cambios locales
    if git diff --quiet; then
        print_status "No hay cambios locales"
        return 0
    fi
    
    # Guardar cambios locales
    git stash
    
    print_status "Cambios locales guardados"
}

# Función para actualizar código
update_code() {
    print_status "Actualizando código..."
    
    # Actualizar código
    git pull origin main
    
    print_status "Código actualizado"
}

# Función para restaurar cambios locales
restore_local_changes() {
    print_status "Restaurando cambios locales..."
    
    # Verificar si hay cambios guardados
    if ! git stash list | grep -q "stash@{0}"; then
        print_status "No hay cambios locales para restaurar"
        return 0
    fi
    
    # Restaurar cambios locales
    git stash pop
    
    print_status "Cambios locales restaurados"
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

# Función para reiniciar servicios Docker
restart_docker_services() {
    print_status "Reiniciando servicios Docker..."
    
    # Reiniciar servicios
    docker-compose up -d
    
    # Esperar a que los servicios estén listos
    print_status "Esperando a que los servicios estén listos..."
    sleep 30
    
    # Verificar estado de los servicios
    docker-compose ps
    
    print_status "Servicios Docker reiniciados"
}

# Función para construir frontend
build_frontend() {
    print_status "Construyendo frontend..."
    
    # Construir frontend
    pnpm build
    
    print_status "Frontend construido"
}

# Función para reiniciar frontend
restart_frontend() {
    print_status "Reiniciando frontend..."
    
    # Verificar si pm2 está instalado
    if ! command -v pm2 &> /dev/null; then
        print_warning "pm2 no está instalado, instalando..."
        npm install -g pm2
    fi
    
    # Reiniciar frontend con pm2
    pm2 restart tianguis-frontend
    
    print_status "Frontend reiniciado"
}

# Función para verificar actualización
verify_update() {
    print_status "Verificando actualización..."
    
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
    
    print_status "Actualización verificada correctamente"
}

# Función para mostrar resumen
show_summary() {
    echo ""
    echo "=========================================="
    echo "🌽 Actualización completada exitosamente!"
    echo "=========================================="
    echo ""
    echo "Comandos útiles:"
    echo "  - Ver logs: docker-compose logs -f"
    echo "  - Reiniciar: docker-compose restart"
    echo "  - Detener: docker-compose down"
    echo "  - Health check: ./core/scripts/health-check.sh"
    echo ""
    echo "=========================================="
}

# Ejecutar funciones
save_local_changes
update_code
restore_local_changes
install_dependencies
build_docker_services
restart_docker_services
build_frontend
restart_frontend
verify_update
show_summary
