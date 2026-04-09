# 📚 Documentación - Tianguis Bitcoin Mérida

Bienvenido a la documentación de Tianguis Bitcoin Mérida.

## 📋 Índice

- [Visión y Cómo Empezar](README.md)
- [Arquitectura](ARCHITECTURE.md)
- [Guía de Deploy](DEPLOYMENT-contabo.md)
- [Guía para Merchants](MERCHANT-GUIDE-es-MX.md)
- [Guía para Desarrolladores](DEVELOPER-GUIDE.md)
- [FAQ](FAQ.md)

## 🎯 Visión

Tianguis Bitcoin Mérida es un marketplace descentralizado que conecta comerciantes y compradores en Mérida, Yucatán, utilizando tecnología Bitcoin y Lightning Network.

### Características Principales

- 🔒 **Descentralizado** - Basado en protocolos Nostr (NIP-15, NIP-99, NIP-72)
- ⚡ **Pagos Lightning** - Transacciones instantáneas con fees mínimos
- 🗺️ **Geolocalización** - Mapa interactivo de comerciantes en Mérida
- 👛 **NWC (Nostr Wallet Connect)** - Conexión fácil a wallets
- 📱 **PWA** - Funciona como app en móviles
- 🌐 **Multiidioma** - Español e Inglés
- 🪙 **Cashu/eCash** - Módulo de tokens ecash para micropagos (opcional)
- 🔐 **Mostro Escrow** - Custodia P2P para operaciones seguras (opcional)
- 🔔 **Notificaciones** - Alertas en tiempo real via Nostr (opcional)

## 🚀 Cómo Empezar

### Para Usuarios

1. **Crea tu identidad Nostr**: Sigue la [guía de onboarding](../onboarding/README.md)
2. **Configura tu wallet Lightning**: Sigue la [guía de wallet](../onboarding/flow/02-wallet-nwc.md)
3. **Conecta tu wallet**: Sigue la [guía de NWC](../onboarding/flow/03-conectar-nwc.md)
4. **Explora productos**: Visita [tianguis-bitcoin-merida.com](https://tianguis-bitcoin-merida.com)

### Para Merchants

1. **Crea tu identidad Nostr**: Sigue la [guía de onboarding](../onboarding/README.md)
2. **Configura tu wallet Lightning**: Sigue la [guía de wallet](../onboarding/flow/02-wallet-nwc.md)
3. **Conecta tu wallet**: Sigue la [guía de NWC](../onboarding/flow/03-conectar-nwc.md)
4. **Publica tu primer producto**: Sigue la [guía de listings](../onboarding/flow/04-publicar-listing.md)
5. **Solicita inclusión curada**: Sigue la [guía de curación](../onboarding/flow/05-inclusion-curada.md)

### Para Desarrolladores

1. **Lee la arquitectura**: Sigue la [guía de arquitectura](ARCHITECTURE.md)
2. **Configura tu entorno**: Sigue la [guía de desarrollo](DEVELOPER-GUIDE.md)
3. **Contribuye**: Sigue las [guías de contribución](DEVELOPER-GUIDE.md#contributing)

## 🏗️ Arquitectura

```
tianguis-bitcoin-merida/
├── app/                      # Next.js App Router principal
├── core/                    # Infraestructura base
│   ├── docker-compose.yml   # Orquestación de servicios
│   ├── relay/               # Nostr Relay (strfry)
│   ├── lnbits/              # LNbits (Lightning)
│   └── proxy/               # Caddy (Proxy)
├── frontend/                # Marketplace (Next.js Pages Router)
│   ├── shopstr-fork/        # Frontend principal
│   └── theme/               # Branding
├── curation/                # Gestión de merchants
├── payments/                # Motor de pagos
├── extras/                  # Módulos opcionales
│   ├── cashu-mint/          # Cashu Mint (ecash)
│   ├── mostro-escrow/       # Mostro (custodia P2P)
│   ├── map/                 # Mapa de geolocalización
│   └── notifications/      # Sistema de notificaciones
├── docs/                    # Documentación
├── onboarding/              # Flujos de onboarding
└── scripts/                 # Scripts de deploy
```

## 🔧 Tecnologías

- **Frontend**: Next.js 15 (App Router), React, TypeScript, TailwindCSS
- **Backend**: Nostr Relay (strfry), LNbits
- **Base de datos**: PostgreSQL
- **Proxy**: Caddy
- **Containerización**: Docker, Docker Compose
- **Monorepo**: pnpm workspaces

## 📖 Documentación por Rol

### Para Usuarios

- [Guía de Onboarding](../onboarding/README.md)
- [Guía para Merchants](MERCHANT-GUIDE-es-MX.md)
- [FAQ](FAQ.md)

### Para Desarrolladores

- [Arquitectura](ARCHITECTURE.md)
- [Guía de Desarrollo](DEVELOPER-GUIDE.md)
- [Guía de Deploy](DEPLOYMENT-contabo.md)

### Para Operadores

- [Guía de Deploy](DEPLOYMENT-contabo.md)
- [Monitoreo](DEVELOPER-GUIDE.md#monitoring)
- [Backup](DEVELOPER-GUIDE.md#backup)

## 🆘 Soporte

- **Telegram**: [@tianguis_bitcoin](https://t.me/tianguis_bitcoin)
- **Email**: hola@tianguis-bitcoin-merida.com
- **Nostr**: npub1... (próximamente)

## 📝 Contribuir a la Documentación

Si encuentras errores o quieres mejorar la documentación:

1. Fork el repositorio
2. Crea una rama para tu mejora
3. Haz los cambios
4. Envía un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia AGPL-3.0 - ver el archivo [LICENSE](../LICENSE) para detalles.

---

**"Bitcoin es para todos"** 🌽⚡
