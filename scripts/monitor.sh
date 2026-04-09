#!/bin/bash

# Tianguis Bitcoin Mérida - Monitor Script
# Este script monitorea el estado de todos los servicios

set -e

echo "🌽 Iniciando monitoreo de Tianguis Bitcoin Mérida..."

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

# Función para verificar servicios Docker
check_docker_services() {
    print_status "Verificando servicios Docker..."
    
    # Verificar si Docker está corriendo
    if ! docker info > /dev/null 2>&1; then
        print_error "Docker no está corriendo"
        return 1
    fi
    
    # Verificar contenedores
    local containers=$(docker-compose ps -q)
    if [ -z "$containers" ]; then
        print_error "No hay contenedores corriendo"
        return 1
    fi
    
    # Verificar estado de cada contenedor
    for container in $containers; do
        local name=$(docker inspect --format='{{.Name}}' $container)
        local status=$(docker inspect --format='{{.State.Status}}' $container)
        
        if [ "$status" = "running" ]; then
            print_status "$name está corriendo"
        else
            print_error "$name no está corriendo (estado: $status)"
            return 1
        fi
    done
    
    print_status "Todos los servicios Docker están corriendo"
    return 0
}

# Función para verificar endpoints HTTP
check_http_endpoints() {
    print_status "Verificando endpoints HTTP..."
    
    # Verificar frontend
    if curl -f http://localhost:3000 > /dev/null 2>&1; then
        print_status "Frontend responde correctamente"
    else
        print_error "Frontend no responde"
        return 1
    fi
    
    # Verificar relay
    if curl -f http://localhost:8080 > /dev/null 2>&1; then
        print_status "Relay responde correctamente"
    else
        print_error "Relay no responde"
        return 1
    fi
    
    # Verificar LNbits
    if curl -f http://localhost:5000 > /dev/null 2>&1; then
        print_status "LNbits responde correctamente"
    else
        print_error "LNbits no responde"
        return 1
    fi
    
    print_status "Todos los endpoints HTTP responden correctamente"
    return 0
}

# Función para verificar base de datos
check_database() {
    print_status "Verificando base de datos..."
    
    # Verificar si PostgreSQL está corriendo
    if ! docker-compose exec -T db pg_isready -U tianguis > /dev/null 2>&1; then
        print_error "Base de datos no está lista"
        return 1
    fi
    
    print_status "Base de datos está lista"
    return 0
}

# Función para verificar uso de disco
check_disk_usage() {
    print_status "Verificando uso de disco..."
    
    # Obtener uso de disco
    local usage=$(df / | tail -1 | awk '{print $5}' | sed 's/%//')
    
    if [ $usage -lt 80 ]; then
        print_status "Uso de disco: ${usage}%"
        return 0
    elif [ $usage -lt 90 ]; then
        print_warning "Uso de disco alto: ${usage}%"
        return 0
    else
        print_error "Uso de disco crítico: ${usage}%"
        return 1
    fi
}

# Función para verificar uso de memoria
check_memory_usage() {
    print_status "Verificando uso de memoria..."
    
    # Obtener uso de memoria
    local total=$(free -m | awk 'NR==2{print $2}')
    local used=$(free -m | awk 'NR==2{print $3}')
    local usage=$((used * 100 / total))
    
    if [ $usage -lt 80 ]; then
        print_status "Uso de memoria: ${usage}% (${used}MB/${total}MB)"
        return 0
    elif [ $usage -lt 90 ]; then
        print_warning "Uso de memoria alto: ${usage}% (${used}MB/${total}MB)"
        return 0
    else
        print_error "Uso de memoria crítico: ${usage}% (${used}MB/${total}MB)"
        return 1
    fi
}

# Función para verificar logs de errores
check_error_logs() {
    print_status "Verificando logs de errores..."
    
    # Contar errores en logs
    local error_count=$(docker-compose logs --tail=100 2>&1 | grep -i "error" | wc -l)
    
    if [ $error_count -eq 0 ]; then
        print_status "No se encontraron errores recientes en logs"
        return 0
    elif [ $error_count -lt 10 ]; then
        print_warning "Se encontraron $error_count errores recientes en logs"
        return 0
    else
        print_error "Se encontraron $error_count errores recientes en logs"
        return 1
    fi
}

# Función para verificar espacio en disco de Docker
check_docker_disk() {
    print_status "Verificando espacio en disco de Docker..."
    
    # Obtener espacio usado por Docker
    local docker_disk=$(docker system df -q | tail -1 | awk '{print $3}')
    
    if [ -z "$docker_disk" ]; then
        print_warning "No se pudo obtener espacio en disco de Docker"
        return 0
    fi
    
    print_status "Espacio en disco de Docker: $docker_disk"
    return 0
}

# Función para mostrar resumen
show_summary() {
    local errors=$1
    local warnings=$2
    
    echo ""
    echo "=========================================="
    if [ $errors -eq 0 ] && [ $warnings -eq 0 ]; then
        print_status "Todos los servicios están funcionando correctamente"
    elif [ $errors -eq 0 ]; then
        print_warning "Servicios funcionando con $warnings advertencias"
    else
        print_error "Se encontraron $errors errores y $warnings advertencias"
    fi
    echo "=========================================="
}

# Función principal
main() {
    local errors=0
    local warnings=0
    
    # Verificar servicios Docker
    check_docker_services || ((errors++))
    
    # Verificar endpoints HTTP
    check_http_endpoints || ((errors++))
    
    # Verificar base de datos
    check_database || ((errors++))
    
    # Verificar uso de disco
    check_disk_usage || ((errors++))
    
    # Verificar uso de memoria
    check_memory_usage || ((warnings++))
    
    # Verificar logs de errores
    check_error_logs || ((warnings++))
    
    # Verificar espacio en disco de Docker
    check_docker_disk || ((warnings++))
    
    # Mostrar resumen
    show_summary $errors $warnings
    
    # Retornar código de salida
    if [ $errors -gt 0 ]; then
        exit 1
    else
        exit 0
    fi
}

# Ejecutar función principal
main
