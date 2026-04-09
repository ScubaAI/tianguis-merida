# 02 - Configurar tu wallet Lightning

Una wallet Lightning te permite enviar y recibir pagos instantáneos con Bitcoin. Es como una billetera digital, pero más rápida y barata.

## 🎯 Objetivo

Configurar una wallet Lightning que soporte NWC (Nostr Wallet Connect) para usar en Tianguis Bitcoin Mérida.

## 💡 ¿Qué es Lightning Network?

Lightning es una red de pagos instantáneos sobre Bitcoin:

- ⚡ **Instantáneo**: Pagos en segundos
- 💰 **Barato**: Fees de centavos
- 🌐 **Global**: Sin fronteras
- 🔒 **Seguro**: Basado en Bitcoin

## 📱 Wallets Recomendadas

### Para Principiantes

#### Wallet of Satoshi (iOS/Android)

**Ventajas**:
- ✅ Muy fácil de usar
- ✅ No necesitas configurar nada
- ✅ Custodial (ellos manejan tus llaves)
- ✅ Soporta NWC

**Desventajas**:
- ❌ Custodial (no tienes control total)
- ❌ Comisiones más altas

**Cómo configurar**:
1. Descarga desde [App Store](https://apps.apple.com/app/wallet-of-satoshi/id1438599608) o [Google Play](https://play.google.com/store/apps/details?id=com.livingroomofsatoshi.wallet)
2. Abre la app y crea una cuenta
3. Anota tu dirección Lightning
4. Ve a Configuración → NWC → Copia tu string de conexión

### Para Usuarios Intermedios

#### Phoenix (iOS/Android)

**Ventajas**:
- ✅ No custodial (tú controlas tus llaves)
- ✅ Canales automáticos
- ✅ Soporta NWC
- ✅ Fees bajos

**Desventajas**:
- ❌ Requiere un depósito inicial para abrir canales
- ❌ Más complejo que Wallet of Satoshi

**Cómo configurar**:
1. Descarga desde [App Store](https://apps.apple.com/app/phoenix-wallet/id1544007371) o [Google Play](https://play.google.com/store/apps/details?id=fr.acinq.phoenix.mainnet)
2. Abre la app y crea una wallet
3. **IMPORTANTE**: Guarda tu seed phrase (12 palabras) en un lugar seguro
4. Haz un depósito inicial (mínimo 10,000 sats)
5. Ve a Configuración → NWC → Copia tu string de conexión

### Para Usuarios Avanzados

#### Zeus (iOS/Android)

**Ventajas**:
- ✅ No custodial
- ✅ Conecta a tu propio nodo Lightning
- ✅ Control total
- ✅ Soporta NWC

**Desventajas**:
- ❌ Requiere un nodo Lightning propio
- ❌ Muy técnico

**Cómo configurar**:
1. Descarga desde [App Store](https://apps.apple.com/app/zeus-wallet/id1456038895) o [Google Play](https://play.google.com/store/apps/details?id=app.zeusln.zeus)
2. Conecta a tu nodo Lightning
3. Ve a Configuración → NWC → Copia tu string de conexión

### Para Desktop

#### Alby (Extensión de Navegador)

**Ventajas**:
- ✅ Fácil de usar en desktop
- ✅ Soporta NWC
- ✅ Integración con navegador
- ✅ No custodial

**Desventajas**:
- ❌ Solo para desktop
- ❌ Requiere extensión de navegador

**Cómo configurar**:
1. Instala la extensión [Alby](https://getalby.com) en tu navegador
2. Crea una wallet o conecta una existente
3. Ve a Configuración → NWC → Copia tu string de conexión

## 🔐 Seguridad de tu Wallet

### Seed Phrase (Frase Semilla)

Si tu wallet te da una seed phrase (12 o 24 palabras):

1. **Escríbela en papel** (no en digital)
2. **Guárdala en un lugar seguro** (caja fuerte, cajón con llave)
3. **No la compartas** con nadie
4. **No la guardes** en fotos, notas, o archivos digitales
5. **Haz una copia de seguridad** en otro lugar seguro

### ⚠️ IMPORTANTE

- Tu **seed phrase** es como la llave de tu caja fuerte
- Si la pierdes, pierdes tus fondos
- Si alguien más la obtiene, puede robar tus fondos

## 💰 ¿Cuánto Necesito?

### Para Compradores

- **Mínimo**: 10,000 sats (≈ $3 USD)
- **Recomendado**: 100,000 sats (≈ $30 USD)
- **Ideal**: Lo que planees gastar en el mes

### Para Merchants

- **Mínimo**: 100,000 sats (≈ $30 USD)
- **Recomendado**: 1,000,000 sats (≈ $300 USD)
- **Ideal**: Depende de tus ventas esperadas

## 🎯 Siguiente Paso

Ahora que tienes tu wallet Lightning configurada, el siguiente paso es conectarla a Tianguis Bitcoin Mérida usando NWC.

**Siguiente**: [03 - Conectar tu wallet con NWC](03-conectar-nwc.md)

## 🆘 Problemas Comunes

### No puedo recibir pagos

- Verifica que tienes canales abiertos (Phoenix)
- Verifica que tienes fondos suficientes
- Intenta con una wallet custodial (Wallet of Satoshi)

### Los pagos son lentos

- Lightning es instantáneo, si es lento hay un problema
- Verifica tu conexión a internet
- Intenta con otra wallet

### No puedo configurar NWC

- Verifica que tu wallet soporta NWC
- Actualiza la app a la última versión
- Intenta con otra wallet

---

**¿Listo para el siguiente paso?** → [03 - Conectar tu wallet con NWC](03-conectar-nwc.md)
