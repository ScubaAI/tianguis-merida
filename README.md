# 🌽 Tianguis Bitcoin Mérida

**Marketplace Bitcoin para Mérida, Yucatán** - Construido sobre Nostr y Lightning Network

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![Nostr](https://img.shields.io/badge/Nostr-Protocol-purple.svg)](https://nostr.info)
[![Lightning](https://img.shields.io/badge/Lightning-Network-yellow.svg)](https://lightning.network)

## 🎯 Visión

Tianguis Bitcoin Mérida es un marketplace descentralizado que conecta comerciantes y compradores en Mérida, Yucatán, utilizando tecnología Bitcoin y Nostr. Sin intermediarios, sin censura, sin fronteras.

## ✨ Características

- 🔒 **Descentralizado** - Basado en protocolos Nostr (NIP-15, NIP-99, NIP-72)
- ⚡ **Pagos Lightning** - Transacciones instantáneas con fees mínimos
- 🗺️ **Geolocalización** - Mapa interactivo de comerciantes en Mérida
- 👛 **NWC (Nostr Wallet Connect)** - Conexión fácil a wallets
- 📱 **PWA** - Funciona como app en móviles
- 🌐 **Multiidioma** - Español e Inglés

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+
- pnpm 8+
- Docker y Docker Compose
- Git

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-org/tianguis-bitcoin-merida.git
cd tianguis-bitcoin-merida

# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# Iniciar servicios
pnpm docker:up

# Iniciar frontend en desarrollo
pnpm dev
```

### Deploy en Contabo

```bash
# Configurar servidor
pnpm setup

# Deploy completo
pnpm deploy
```

## 📁 Estructura del Proyecto

```
tianguis-bitcoin-merida/
├── core/                    # Infraestructura base (Docker, Relay, LNbits)
├── onboarding/              # Guías para nuevos usuarios
├── frontend/                # Marketplace (Next.js)
├── curation/                # Gestión de comerciantes
├── payments/                # Motor de pagos y fees
├── extras/                  # Módulos opcionales
├── docs/                    # Documentación
└── scripts/                 # Scripts de deploy y mantenimiento
```

## 🛠️ Tecnologías

- **Frontend**: Next.js 15, React, TypeScript, TailwindCSS
- **Backend**: Nostr Relay (strfry), LNbits
- **Base de datos**: PostgreSQL
- **Proxy**: Caddy
- **Containerización**: Docker, Docker Compose
- **Monorepo**: pnpm workspaces

## 📚 Documentación

- [Arquitectura](docs/ARCHITECTURE.md)
- [Guía de Deploy](docs/DEPLOYMENT-contabo.md)
- [Guía para Merchants](docs/MERCHANT-GUIDE-es-MX.md)
- [Guía para Desarrolladores](docs/DEVELOPER-GUIDE.md)
- [FAQ](docs/FAQ.md)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia AGPL-3.0 - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- Comunidad Nostr
- Comunidad Bitcoin Mérida
- Proyecto Shopstr (inspiración)
- LNbits team

## 📞 Contacto

- Nostr: `npub1...` (próximamente)
- Telegram: [@tianguis_bitcoin](https://t.me/tianguis_bitcoin)
- Email: hola@tianguis-bitcoin-merida.com

---

**"Bitcoin es para todos"** 🌽⚡
