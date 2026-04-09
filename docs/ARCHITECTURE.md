# 🏗️ Arquitectura - Tianguis Bitcoin Mérida

## Visión General

Tianguis Bitcoin Mérida es un marketplace descentralizado construido sobre protocolos Nostr y Lightning Network. La arquitectura está diseñada para ser:

- **Descentralizada**: Sin punto único de fallo
- **Escalable**: Fácil de expandir y mantener
- **Segura**: Protección de datos y transacciones
- **Modular**: Componentes independientes y reutilizables

## Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENTES                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Web App │  │  Mobile  │  │  Nostr   │  │  Wallet  │   │
│  │ (Next.js)│  │   (PWA)  │  │   Apps   │  │   (NWC)  │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │              │              │              │         │
└───────┼──────────────┼──────────────┼──────────────┼─────────┘
        │              │              │              │
        ▼              ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                      PROXY (Caddy)                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  - SSL/TLS termination                               │  │
│  │  - Load balancing                                    │  │
│  │  - Rate limiting                                     │  │
│  │  - CORS headers                                      │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
        │              │              │              │
        ▼              ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                    SERVICIOS CORE                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Relay   │  │  LNbits  │  │   DB     │  │ Frontend │   │
│  │ (strfry) │  │          │  │(Postgres)│  │ (Next.js)│   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │              │              │              │         │
└───────┼──────────────┼──────────────┼──────────────┼─────────┘
        │              │              │              │
        ▼              ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────┐
│                    PROTOCOLOS                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Nostr   │  │ Lightning│  │   NWC    │  │  NIP-99  │   │
│  │          │  │  Network │  │          │  │          │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Componentes Principales

### 1. Nostr Relay (strfry)

**Responsabilidad**: Almacenar y distribuir eventos Nostr

**Tecnología**: strfry (implementación en C++)

**Puerto**: 8080

**Funcionalidades**:

- Almacenar eventos Nostr (NIP-15, NIP-99, NIP-72)
- Distribuir eventos a clientes
- Validar eventos según protocolo
- Rate limiting por conexión

**Configuración**: `core/relay/config.toml`

### 2. LNbits

**Responsabilidad**: Procesar pagos Lightning

**Tecnología**: LNbits (Python)

**Puerto**: 5000

**Funcionalidades**:

- Crear facturas Lightning
- Procesar pagos
- Gestionar wallets
- Webhooks para notificaciones

**Configuración**: `core/lnbits/config/lnbits.env`

### 3. PostgreSQL Database

**Responsabilidad**: Almacenar datos de la aplicación

**Tecnología**: PostgreSQL 15

**Puerto**: 5432

**Funcionalidades**:

- Almacenar usuarios
- Almacenar transacciones
- Almacenar configuraciones
- Almacenar logs

**Esquema**: Ver `docs/DATABASE-SCHEMA.md`

### 4. Caddy Proxy

**Responsabilidad**: Proxy inverso y SSL/TLS

**Tecnología**: Caddy 2

**Puerto**: 80, 443

**Funcionalidades**:

- Terminación SSL/TLS
- Load balancing
- Rate limiting
- CORS headers
- Logging

**Configuración**: `core/proxy/Caddyfile`

### 5. Frontend (Next.js App Router)

**Responsabilidad**: Interfaz de usuario principal

**Tecnología**: Next.js 15 (App Router), React, TypeScript

**Puerto**: 3000

**Funcionalidades**:

- Marketplace UI
- Mapa interactivo
- Conexión NWC
- Gestión de listings

**Estructura**: `frontend/shopstr-fork/` (Pages Router), `app/` (App Router)

## Módulos Extra

### 1. Cashu Mint

**Responsabilidad**: Emisión de tokens ecash para micropagos

**Tecnología**: Cashu NUT-09

**Puerto**: 3338

**Funcionalidades**:

- Minting de tokens Cashu
- Interoperabilidad con wallets Cashu
- Microtransacciones de bajo valor

### 2. Mostro Escrow

**Responsabilidad**: Custodia P2P para operaciones

**Tecnología**: Mostro (NIP-101)

**Funcionalidades**:

- Custodia de fondos durante transacción
- Resolución de disputas
- Operaciones P2P seguras

### 3. Mapa Interactivo

**Responsabilidad**: Geolocalización de merchants

**Funcionalidades**:

- Mapa de comerciantes en Mérida
- Filtros por categoría
- Información de ubicación

### 4. Notificaciones

**Responsabilidad**: Sistema de alertas

**Tecnología**: Nostr (NIP-31, NIP-40)

**Funcionalidades**:

- Notificaciones push
- Alertas de transacciones
- Mensajes del sistema

## Protocolos Utilizados

### Nostr

**NIP-15**: End-to-End Encrypted Direct Messages

- Para comunicación privada entre usuarios

**NIP-99**: Classified Listings

- Para publicar productos/servicios

**NIP-72**: Moderated Communities

- Para gestión de merchants curados

**NIP-57**: Lightning Zaps

- Para pagos Lightning

### Lightning Network

**BOLT 11**: Invoice

- Para solicitar pagos

**BOLT 12**: Offers

- Para ofertas recurrentes

### NWC (Nostr Wallet Connect)

**NIP-47**: Nostr Wallet Connect

- Para conectar wallets a aplicaciones

## Flujo de Datos

### 1. Publicar Listing

```
Usuario → Frontend → Nostr Relay → Almacenamiento
```

1. Usuario crea listing en Frontend
2. Frontend genera evento Nostr (NIP-99)
3. Evento se publica en Nostr Relay
4. Relay almacena y distribuye evento

### 2. Comprar Producto

```
Comprador → Frontend → LNbits → Lightning Network → Vendedor
```

1. Comprador selecciona producto
2. Frontend crea factura via LNbits
3. Comprador paga via Lightning
4. LNbits confirma pago
5. Frontend notifica a vendedor

### 3. Aprobar Merchant

```
Admin → Script → curated-merchants.json → Frontend
```

1. Admin ejecuta script de aprobación
2. Script actualiza curated-merchants.json
3. Frontend lee lista curada
4. Merchant aparece como verificado

## Seguridad

### Autenticación

- **Nostr**: Basado en llaves criptográficas
- **NWC**: Conexión segura entre wallet y app
- **JWT**: Para sesiones de usuario

### Autorización

- **Roles**: Admin, Merchant, Buyer
- **Permisos**: Basados en roles
- **Validación**: En cada request

### Datos

- **Encriptación**: TLS 1.3 para todas las conexiones
- **Backup**: Diario con retención de 30 días
- **Logs**: Acceso y errores

## Escalabilidad

### Horizontal

- **Frontend**: Múltiples instancias behind load balancer
- **Relay**: Múltiples relays con sincronización
- **LNbits**: Múltiples instancias con shared database

### Vertical

- **Database**: Optimización de queries e índices
- **Cache**: Redis para datos frecuentes
- **CDN**: Para assets estáticos

## Monitoreo

### Métricas

- **Prometheus**: Recolección de métricas
- **Grafana**: Visualización de métricas
- **Alertas**: Notificaciones de problemas

### Logs

- **Structured Logging**: JSON format
- **Log Aggregation**: Centralized logging
- **Log Retention**: 30 días

### Health Checks

- **Endpoint**: `/health`
- **Interval**: 30 segundos
- **Services**: Relay, LNbits, Database, Frontend

## Deployment

### Desarrollo

```bash
# Iniciar servicios
docker-compose up -d

# Iniciar frontend
pnpm dev
```

### Producción

```bash
# Deploy en Contabo
pnpm deploy
```

Ver [Guía de Deploy](DEPLOYMENT-contabo.md) para más detalles.

## Referencias

- [Nostr Protocol](https://nostr.info)
- [Lightning Network](https://lightning.network)
- [LNbits Documentation](https://lnbits.com)
- [strfry Documentation](https://github.com/hoytech/strfry)
- [Next.js Documentation](https://nextjs.org)
- [Caddy Documentation](https://caddyserver.com)
