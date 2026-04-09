# Cashu Mint

Mint propio de Cashu para el Tianguis Bitcoin Mérida.

## Estado

🚧 **En desarrollo** - Próximamente disponible

## Descripción

Cashu es un protocolo de eCash para Bitcoin. Un mint propio permitirá:

- Tokens de eCash para transacciones rápidas
- Privacidad mejorada para usuarios
- Transacciones offline
- Fees mínimos

## Configuración

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Iniciar mint
npm start
```

## Variables de Entorno

```env
CASHU_MINT_PORT=3338
CASHU_MINT_PRIVATE_KEY=your_private_key
CASHU_MINT_RELAY_URL=wss://relay.tianguis-bitcoin-merida.com
CASHU_MINT_LNBITS_URL=https://lnbits.tianguis-bitcoin-merida.com
CASHU_MINT_LNBITS_API_KEY=your_api_key
```

## Docker

```bash
# Construir imagen
docker build -t tianguis-cashu-mint .

# Ejecutar contenedor
docker run -d \
  --name tianguis-cashu-mint \
  -p 3338:3338 \
  --env-file .env \
  tianguis-cashu-mint
```

## Uso

```typescript
import { CashuMint } from './mint';

const mint = new CashuMint({
  port: 3338,
  privateKey: process.env.CASHU_MINT_PRIVATE_KEY,
  relayUrl: process.env.CASHU_MINT_RELAY_URL
});

// Iniciar mint
await mint.start();

// Crear token
const token = await mint.createToken({
  amount: 1000,
  memo: 'Pago por tacos'
});

// Verificar token
const isValid = await mint.verifyToken(token);
```

## API Endpoints

- `GET /info` - Información del mint
- `GET /keys` - Llaves públicas
- `GET /keysets` - Keysets activos
- `POST /mint` - Crear tokens
- `POST /melt` - Redimir tokens
- `POST /split` - Dividir tokens

## Documentación

- [Cashu Protocol](https://cashu.space)
- [NIP-61: Cashu](https://github.com/nostr-protocol/nips/blob/master/61.md)
- [Cashu GitHub](https://github.com/cashubtc)
