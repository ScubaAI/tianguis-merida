#!/bin/bash

# Tianguis Bitcoin Mérida - Setup Script
# Este script configura el servidor Contabo para producción

set -e

echo "🌽 Iniciando setup de Tianguis Bitcoin Mérida..."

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

# Actualizar sistema
print_status "Actualizando sistema..."
apt-get update && apt-get upgrade -y

# Instalar dependencias
print_status "Instalando dependencias..."
apt-get install -y \
    curl \
    git \
    wget \
    unzip \
    software-properties-common \
    apt-transport-https \
    ca-certificates \
    gnupg \
    lsb-release

# Instalar Docker
print_status "Instalando Docker..."
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com -o get-docker.sh
    sh get-docker.sh
    rm get-docker.sh
    systemctl enable docker
    systemctl start docker
    print_status "Docker instalado correctamente"
else
    print_warning "Docker ya está instalado"
fi

# Instalar Docker Compose
print_status "Instalando Docker Compose..."
if ! command -v docker-compose &> /dev/null; then
    curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    chmod +x /usr/local/bin/docker-compose
    print_status "Docker Compose instalado correctamente"
else
    print_warning "Docker Compose ya está instalado"
fi

# Instalar Node.js y pnpm
print_status "Instalando Node.js y pnpm..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
    apt-get install -y nodejs
    print_status "Node.js instalado correctamente"
else
    print_warning "Node.js ya está instalado"
fi

if ! command -v pnpm &> /dev/null; then
    npm install -g pnpm
    print_status "pnpm instalado correctamente"
else
    print_warning "pnpm ya está instalado"
fi

# Crear directorio del proyecto
print_status "Configurando directorio del proyecto..."
PROJECT_DIR="/opt/tianguis-bitcoin-merida"
mkdir -p $PROJECT_DIR
cd $PROJECT_DIR

# Clonar repositorio (si no existe)
if [ ! -d ".git" ]; then
    print_status "Clonando repositorio..."
    git clone https://github.com/tu-org/tianguis-bitcoin-merida.git .
else
    print_warning "Repositorio ya existe, actualizando..."
    git pull
fi

# Instalar dependencias
print_status "Instalando dependencias del proyecto..."
pnpm install

# Configurar variables de entorno
if [ ! -f ".env" ]; then
    print_status "Configurando variables de entorno..."
    cp .env.example .env
    print_warning "Por favor, edita el archivo .env con tus configuraciones"
    print_warning "nano $PROJECT_DIR/.env"
else
    print_warning "Archivo .env ya existe"
fi

# Configurar firewall
print_status "Configurando firewall..."
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw allow 8080/tcp  # Relay
ufw allow 5000/tcp  # LNbits
ufw --force enable
print_status "Firewall configurado"

# Configurar límites del sistema
print_status "Configurando límites del sistema..."
cat >> /etc/security/limits.conf << EOF
* soft nofile 65535
* hard nofile 65535
EOF

# Configurar swap (si es necesario)
if [ ! -f "/swapfile" ]; then
    print_status "Configurando swap..."
    fallocate -l 2G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' >> /etc/fstab
    print_status "Swap configurado (2GB)"
fi

# Iniciar servicios
print_status "Iniciando servicios..."
docker-compose up -d

# Esperar a que los servicios estén listos
print_status "Esperando a que los servicios estén listos..."
sleep 30

# Verificar estado de los servicios
print_status "Verificando estado de los servicios..."
docker-compose ps

# Configurar backup automático
print_status "Configurando backup automático..."
(crontab -l 2>/dev/null; echo "0 2 * * * $PROJECT_DIR/core/scripts/backup.sh") | crontab -
print_status "Backup automático configurado (diario a las 2:00 AM)"

# Configurar monitoreo
print_status "Configurando monitoreo..."
(crontab -l 2>/dev/null; echo "*/5 * * * * $PROJECT_DIR/core/scripts/health-check.sh") | crontab -
print_status "Monitoreo configurado (cada 5 minutos)"

# Mensaje final
echo ""
echo "=========================================="
echo "🌽 Setup completado exitosamente!"
echo "=========================================="
echo ""
echo "Próximos pasos:"
echo "1. Edita el archivo .env con tus configuraciones:"
echo "   nano $PROJECT_DIR/.env"
echo ""
echo "2. Reinicia los servicios:"
echo "   cd $PROJECT_DIR && docker-compose restart"
echo ""
echo "3. Verifica el estado:"
echo "   cd $PROJECT_DIR && docker-compose ps"
echo ""
echo "4. Accede a tu aplicación:"
echo "   https://$DOMAIN"
echo ""
echo "Documentación: $PROJECT_DIR/docs/"
echo "=========================================="
