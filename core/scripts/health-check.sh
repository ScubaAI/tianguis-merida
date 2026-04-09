#!/bin/bash

# Tianguis Bitcoin Mérida - Health Check Script
# Este script verifica el estado de todos los servicios

set -e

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
LOG_FILE="$PROJECT_DIR/logs/health-check.log"
NOTIFICATION_WEBHOOK=${NOTIFICATION_WEBHOOK_URL:-""}

# Crear directorio de logs si no existe
mkdir -p $PROJECT_DIR/logs

# Función para registrar en log
log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" >> $LOG_FILE
}

# Función para enviar notificación
send_notification() {
    local message="$1"
    local status="$2"
    
    if [ -n "$NOTIFICATION_WEBHOOK" ]; then
        curl -X POST -H 'Content-type: application/json' \
            --data "{\"text\":\"[$status] Tianguis Bitcoin Mérida: $message\"}" \
            $NOTIFICATION_WEBHOOK > /dev/null 2>&1
    fi
}

# Función para verificar servicio Docker
check_docker_service() {
    local service_name="$1"
    local container_name="$2"
    
    if docker ps --format '{{.Names}}' | grep -q "$container_name"; then
        local status=$(docker inspect --format='{{.State.Status}}' $container_name)
        if [ "$status" = "running" ]; then
            print_status "$service_name está corriendo"
            log_message "OK: $service_name está corriendo"
            return 0
        else
            print_error "$service_name no está corriendo (estado: $status)"
            log_message "ERROR: $service_name no está corriendo (estado: $status)"
            return 1
        fi
    else
        print_error "$service_name no encontrado"
        log_message "ERROR: $service_name no encontrado"
        return 1
    fi
}

# Función para verificar endpoint HTTP
check_http_endpoint() {
    local service_name="$1"
    local url="$2"
    local expected_code="${3:-200}"
    
    local response=$(curl -s -o /dev/null -w "%{http_code}" $url 2>/dev/null || echo "000")
    
    if [ "$response" = "$expected_code" ]; then
        print_status "$service_name responde correctamente (HTTP $response)"
        log_message "OK: $service_name responde correctamente (HTTP $response)"
        return 0
    else
        print_error "$service_name no responde correctamente (HTTP $response)"
        log_message "ERROR: $service_name no responde correctamente (HTTP $response)"
        return 1
    fi
}

# Función para verificar base de datos
check_database() {
    if docker-compose exec -T db pg_isready -U $POSTGRES_USER > /dev/null 2>&1; then
        print_status "Base de datos PostgreSQL está lista"
        log_message "OK: Base de datos PostgreSQL está lista"
        return 0
    else
        print_error "Base de datos PostgreSQL no está lista"
        log_message "ERROR: Base de datos PostgreSQL no está lista"
        return 1
    fi
}

# Función para verificar uso de disco
check_disk_usage() {
    local usage=$(df / | tail -1 | awk '{print $5}' | sed 's/%//')
    
    if [ $usage -lt 80 ]; then
        print_status "Uso de disco: ${usage}%"
        log_message "OK: Uso de disco: ${usage}%"
        return 0
    elif [ $usage -lt 90 ]; then
        print_warning "Uso de disco alto: ${usage}%"
        log_message "WARNING: Uso de disco alto: ${usage}%"
        return 0
    else
        print_error "Uso de disco crítico: ${usage}%"
        log_message "ERROR: Uso de disco crítico: ${usage}%"
        return 1
    fi
}

# Función para verificar uso de memoria
check_memory_usage() {
    local total=$(free -m | awk 'NR==2{print $2}')
    local used=$(free -m | awk 'NR==2{print $3}')
    local usage=$((used * 100 / total))
    
    if [ $usage -lt 80 ]; then
        print_status "Uso de memoria: ${usage}% (${used}MB/${total}MB)"
        log_message "OK: Uso de memoria: ${usage}% (${used}MB/${total}MB)"
        return 0
    elif [ $usage -lt 90 ]; then
        print_warning "Uso de memoria alto: ${usage}% (${used}MB/${total}MB)"
        log_message "WARNING: Uso de memoria alto: ${usage}% (${used}MB/${total}MB)"
        return 0
    else
        print_error "Uso de memoria crítico: ${usage}% (${used}MB/${total}MB)"
        log_message "ERROR: Uso de memoria crítico: ${usage}% (${used}MB/${total}MB)"
        return 1
    fi
}

# Función para verificar logs de errores
check_error_logs() {
    local error_count=$(docker-compose logs --tail=100 2>&1 | grep -i "error" | wc -l)
    
    if [ $error_count -eq 0 ]; then
        print_status "No se encontraron errores recientes en logs"
        log_message "OK: No se encontraron errores recientes en logs"
        return 0
    elif [ $error_count -lt 10 ]; then
        print_warning "Se encontraron $error_count errores recientes en logs"
        log_message "WARNING: Se encontraron $error_count errores recientes en logs"
        return 0
    else
        print_error "Se encontraron $error_count errores recientes en logs"
        log_message "ERROR: Se encontraron $error_count errores recientes en logs"
        return 1
    fi
}

# Función principal
main() {
    echo "🌽 Iniciando health check de Tianguis Bitcoin Mérida..."
    echo ""
    
    local errors=0
    local warnings=0
    
    # Verificar servicios Docker
    echo "Verificando servicios Docker..."
    check_docker_service "Relay Nostr" "tianguis-relay" || ((errors++))
    check_docker_service "LNbits" "tianguis-lnbits" || ((errors++))
    check_docker_service "Base de datos" "tianguis-db" || ((errors++))
    check_docker_service "Proxy" "tianguis-proxy" || ((errors++))
    
    echo ""
    
    # Verificar endpoints HTTP
    echo "Verificando endpoints HTTP..."
    check_http_endpoint "Relay Nostr" "http://localhost:8080" || ((errors++))
    check_http_endpoint "LNbits" "http://localhost:5000" || ((errors++))
    check_http_endpoint "Proxy" "http://localhost:80" || ((errors++))
    
    echo ""
    
    # Verificar base de datos
    echo "Verificando base de datos..."
    check_database || ((errors++))
    
    echo ""
    
    # Verificar recursos del sistema
    echo "Verificando recursos del sistema..."
    check_disk_usage || ((errors++))
    check_memory_usage || ((warnings++))
    
    echo ""
    
    # Verificar logs de errores
    echo "Verificando logs de errores..."
    check_error_logs || ((warnings++))
    
    echo ""
    
    # Resumen
    echo "=========================================="
    if [ $errors -eq 0 ] && [ $warnings -eq 0 ]; then
        print_status "Todos los servicios están funcionando correctamente"
        log_message "OK: Todos los servicios están funcionando correctamente"
        send_notification "Todos los servicios están funcionando correctamente" "OK"
    elif [ $errors -eq 0 ]; then
        print_warning "Servicios funcionando con $warnings advertencias"
        log_message "WARNING: Servicios funcionando con $warnings advertencias"
        send_notification "Servicios funcionando con $warnings advertencias" "WARNING"
    else
        print_error "Se encontraron $errors errores y $warnings advertencias"
        log_message "ERROR: Se encontraron $errors errores y $warnings advertencias"
        send_notification "Se encontraron $errors errores y $warnings advertencias" "ERROR"
    fi
    echo "=========================================="
    
    # Retornar código de salida
    if [ $errors -gt 0 ]; then
        exit 1
    else
        exit 0
    fi
}

# Ejecutar función principal
main
