# 03 - Conectar tu wallet con NWC

NWC (Nostr Wallet Connect) permite conectar tu wallet Lightning a Tianguis Bitcoin Mérida. Es como "iniciar sesión" con tu wallet.

## 🎯 Objetivo

Conectar tu wallet Lightning a Tianguis Bitcoin Mérida usando NWC para poder pagar y recibir pagos.

## 💡 ¿Qué es NWC?

NWC (Nostr Wallet Connect) es un protocolo que permite:

- 🔗 **Conectar** tu wallet a aplicaciones Nostr
- 💰 **Pagar** sin salir de la aplicación
- 📥 **Recibir** pagos directamente a tu wallet
- 🔒 **Seguro**: Tú controlas los permisos

## 📋 Requisitos

- ✅ Una wallet Lightning que soporte NWC (ver [guía 02](02-wallet-nwc.md))
- ✅ Tu identidad Nostr (ver [guía 01](01-crear-npub.md))
- ✅ Acceso a Tianguis Bitcoin Mérida

## 🔌 Paso 1: Obtener tu String de Conexión NWC

### Wallet of Satoshi

1. Abre la app
2. Ve a **Configuración** → **NWC**
3. Toca **"Copy Connection String"**
4. Guarda el string (empieza con `nostr+walletconnect://`)

### Phoenix

1. Abre la app
2. Ve a **Settings** → **Nostr Wallet Connect**
3. Toca **"Copy Connection String"**
4. Guarda el string

### Alby

1. Abre la extensión en tu navegador
2. Ve a **Settings** → **Nostr Wallet Connect**
3. Toca **"Copy Connection String"**
4. Guarda el string

### Zeus

1. Abre la app
2. Ve a **Settings** → **Nostr Wallet Connect**
3. Toca **"Copy Connection String"**
4. Guarda el string

## 🔗 Paso 2: Conectar a Tianguis Bitcoin Mérida

### Opción A: Desde el Frontend (Recomendado)

1. **Visita** [tianguis-bitcoin-merida.com](https://tianguis-bitcoin-merida.com)
2. **Haz clic** en "Conectar Wallet" o "Connect Wallet"
3. **Pega** tu string de conexión NWC
4. **Autoriza** los permisos en tu wallet
5. **Verifica** que la conexión fue exitosa

### Opción B: Desde tu Wallet

1. **Abre** tu wallet Lightning
2. **Escanea** el código QR de Tianguis Bitcoin Mérida
3. **Autoriza** los permisos
4. **Verifica** que la conexión fue exitosa

## 🔐 Paso 3: Configurar Permisos

Cuando conectes tu wallet, te pedirá permisos. Aquí te explicamos qué significa cada uno:

### Permisos Básicos (Recomendados)

- ✅ **Pay**: Permite pagar desde Tianguis
- ✅ **Invoice**: Permite crear facturas para recibir pagos
- ✅ **Balance**: Permite ver tu balance (opcional)

### Permisos Avanzados (Opcional)

- ⚠️ **Lookup**: Permite buscar transacciones
- ⚠️ **Sign**: Permite firmar eventos Nostr

### ⚠️ IMPORTANTE

- Solo otorga permisos que necesites
- Puedes revocar permisos en cualquier momento
- Si algo no se siente bien, no lo autorices

## ✅ Paso 4: Verificar la Conexión

Una vez conectado:

1. **Verifica** que aparece tu balance en Tianguis
2. **Prueba** hacer un pago pequeño (100 sats)
3. **Verifica** que el pago se refleja en tu wallet
4. **Verifica** que puedes recibir pagos

## 🔧 Solución de Problemas

### No puedo conectar mi wallet

- Verifica que tu wallet soporta NWC
- Verifica que tienes conexión a internet
- Intenta con otra wallet
- Reinicia la app e intenta de nuevo

### La conexión se pierde

- Verifica que tu wallet está abierta
- Verifica que tienes fondos suficientes
- Intenta reconectar
- Contacta soporte si persiste

### No puedo pagar

- Verifica que tienes fondos suficientes
- Verifica que los permisos están correctos
- Verifica que tu wallet está conectada
- Intenta con un pago más pequeño

### No puedo recibir pagos

- Verifica que tienes permisos de "Invoice"
- Verifica que tu wallet puede recibir pagos
- Verifica que tienes canales abiertos (Phoenix)
- Intenta con otra wallet

## 🎯 Siguiente Paso

Ahora que tienes tu wallet conectada, el siguiente paso es publicar tu primer listing (si eres merchant) o explorar productos (si eres comprador).

**Para Merchants**: [04 - Publicar tu primer listing](04-publicar-listing.md)

**Para Compradores**: Explora productos en [tianguis-bitcoin-merida.com](https://tianguis-bitcoin-merida.com)

## 🆘 Ayuda

Si tienes problemas:

- **Telegram**: [@tianguis_bitcoin](https://t.me/tianguis_bitcoin)
- **Email**: hola@tianguis-bitcoin-merida.com

---

**¿Listo para el siguiente paso?** → [04 - Publicar tu primer listing](04-publicar-listing.md)
