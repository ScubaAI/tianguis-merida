# 🚀 Guía de Deploy - Contabo

Esta guía te ayudará a desplegar Tianguis Bitcoin Mérida en un servidor Contabo.

## 📋 Requisitos

### Servidor Contabo

- **Tipo**: VPS S o superior
- **OS**: Ubuntu 22.04 LTS
- **RAM**: Mínimo 4GB (recomendado 8GB)
- **Storage**: Mínimo 50GB (recomendado 100GB)
- **CPU**: Mínimo 2 cores (recomendado 4 cores)

### Dominio

- **Dominio**: tianguis-bitcoin-merida.com (o tu dominio)
- **DNS**: Apuntando a la IP del servidor
- **SSL**: Se configurará automáticamente con Caddy

### Cuentas

- **Contabo**: Acceso al panel de control
- **GitHub**: Para clonar el repositorio
- **Email**: Para certificados SSL

## 🛠️ Paso 1: Configurar Servidor

### 1.1 Conectar al Servidor

```bash
ssh root@tu-ip-del-servidor
```

### 1.2 Actualizar Sistema

```bash
apt update && apt upgrade -y
```

### 1.3 Instalar Dependencias

```bash
# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
rm get-docker.sh

# Instalar Docker Compose
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Instalar Node.js y pnpm
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
npm install -g pnpm

# Instalar Git
apt install -y git
```

### 1.4 Configurar Firewall

```bash
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw allow 8080/tcp  # Relay
ufw allow 5000/tcp  # LNbits
ufw --force enable
```

## 📦 Paso 2: Clonar Repositorio

### 2.1 Crear Directorio

```bash
mkdir -p /opt/tianguis-bitcoin-merida
cd /opt/tianguis-bitcoin-merida
```

### 2.2 Clonar Repositorio

```bash
git clone https://github.com/tu-org/tianguis-bitcoin-merida.git .
```

### 2.3 Instalar Dependencias

```bash
pnpm install
```

## ⚙️ Paso 3: Configurar Variables de Entorno

### 3.1 Copiar Archivo de Ejemplo

```bash
cp .env.example .env
```

### 3.2 Editar Variables

```bash
nano .env
```

### 3.3 Variables Requeridas

```env
# Dominio
DOMAIN=tianguis-bitcoin-merida.com
ACME_EMAIL=tu-email@example.com

# Base de datos
POSTGRES_USER=tianguis
POSTGRES_PASSWORD=contraseña-segura-aqui
POSTGRES_DB=tianguis_db

# LNbits
LNBITS_ADMIN_KEY=tu-admin-key-aqui
LNBITS_INVOICE_KEY=tu-invoice-key-aqui

# Relay
RELAY_NAME=Tianguis Bitcoin Mérida
RELAY_DESCRIPTION=Relay Nostr para el Tianguis Bitcoin de Mérida
RELAY_PUBKEY=tu-relay-pubkey-aqui

# Frontend
NEXT_PUBLIC_RELAY_URL=wss://relay.tianguis-bitcoin-merida.com
NEXT_PUBLIC_LNBITS_URL=https://lnbits.tianguis-bitcoin-merida.com
NEXT_PUBLIC_DOMAIN=tianguis-bitcoin-merida.com
```

## 🚀 Paso 4: Deploy

### 4.1 Opción A: Deploy Automático (Recomendado)

```bash
# Ejecutar script de deploy
./scripts/deploy-contabo.sh
```

### 4.2 Opción B: Deploy Manual

```bash
# Iniciar servicios
docker-compose up -d

# Esperar a que los servicios estén listos
sleep 30

# Verificar estado
docker-compose ps

# Construir frontend
pnpm build

# Iniciar frontend
pnpm start
```

## 🔧 Paso 5: Configurar DNS

### 5.1 Registros DNS Necesarios

```
A     @                    tu-ip-del-servidor
A     relay                tu-ip-del-servidor
A     lnbits               tu-ip-del-servidor
A     api                  tu-ip-del-servidor
CNAME www                  @
```

### 5.2 Verificar DNS

```bash
# Verificar registros DNS
dig tianguis-bitcoin-merida.com
dig relay.tianguis-bitcoin-merida.com
dig lnbits.tianguis-bitcoin-merida.com
```

## ✅ Paso 6: Verificar Deploy

### 6.1 Verificar Servicios

```bash
# Verificar contenedores
docker-compose ps

# Verificar logs
docker-compose logs -f

# Verificar health check
./core/scripts/health-check.sh
```

### 6.2 Verificar Acceso

```bash
# Verificar frontend
curl -I https://tianguis-bitcoin-merida.com

# Verificar relay
curl -I https://relay.tianguis-bitcoin-merida.com

# Verificar LNbits
curl -I https://lnbits.tianguis-bitcoin-merida.com
```

### 6.3 Verificar SSL

```bash
# Verificar certificados SSL
openssl s_client -connect tianguis-bitcoin-merida.com:443 -servername tianguis-bitcoin-merida.com
```

## 🔄 Paso 7: Configurar Actualizaciones

### 7.1 Script de Actualización

```bash
# Crear script de actualización
cat > /opt/tianguis-bitcoin-merida/scripts/update.sh << 'EOF'
#!/bin/bash
cd /opt/tianguis-bitcoin-merida
git pull
pnpm install
docker-compose build
docker-compose up -d
pnpm build
pm2 restart all
EOF

chmod +x /opt/tianguis-bitcoin-merida/scripts/update.sh
```

### 7.2 Actualización Automática

```bash
# Agregar a crontab
(crontab -l 2>/dev/null; echo "0 3 * * * /opt/tianguis-bitcoin-merida/scripts/update.sh") | crontab -
```

## 📊 Paso 8: Configurar Monitoreo

### 8.1 Health Check Automático

```bash
# Agregar a crontab
(crontab -l 2>/dev/null; echo "*/5 * * * * /opt/tianguis-bitcoin-merida/core/scripts/health-check.sh") | crontab -
```

### 8.2 Backup Automático

```bash
# Agregar a crontab
(crontab -l 2>/dev/null; echo "0 2 * * * /opt/tianguis-bitcoin-merida/core/scripts/backup.sh") | crontab -
```

## 🆘 Solución de Problemas

### Servicios No Inician

```bash
# Verificar logs
docker-compose logs

# Reiniciar servicios
docker-compose restart

# Reconstruir servicios
docker-compose build --no-cache
docker-compose up -d
```

### No Accedo al Sitio

```bash
# Verificar firewall
ufw status

# Verificar DNS
dig tianguis-bitcoin-merida.com

# Verificar servicios
docker-compose ps
```

### Errores de SSL

```bash
# Verificar certificados
ls -la /data/caddy/certificates/

# Reiniciar Caddy
docker-compose restart proxy

# Verificar logs de Caddy
docker-compose logs proxy
```

### Base de Datos No Conecta

```bash
# Verificar PostgreSQL
docker-compose exec db psql -U tianguis -d tianguis_db

# Verificar logs
docker-compose logs db

# Reiniciar base de datos
docker-compose restart db
```

## 📚 Recursos Adicionales

- [Documentación de Contabo](https://contabo.com/en/docs/)
- [Documentación de Docker](https://docs.docker.com/)
- [Documentación de Caddy](https://caddyserver.com/docs/)
- [Documentación de LNbits](https://lnbits.com/docs/)

## 🆘 Soporte

Si tienes problemas:

- **Telegram**: [@tianguis_bitcoin](https://t.me/tianguis_bitcoin)
- **Email**: hola@tianguis-bitcoin-merida.com

---

**"Bitcoin es para todos"** 🌽⚡
