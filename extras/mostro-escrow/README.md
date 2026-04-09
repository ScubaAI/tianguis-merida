# Mostro Escrow Integration

Integración opcional con Mostro para sistema de escrow.

## Estado

🚧 **En desarrollo** - Próximamente disponible

## Descripción

Mostro es un bot de Telegram que facilita transacciones P2P de Bitcoin. Esta integración permitirá:

- Sistema de escrow para transacciones
- Resolución de disputas
- Protección para compradores y ventas

## Configuración

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Iniciar servicio
npm start
```

## Variables de Entorno

```env
MOSTRO_BOT_TOKEN=your_bot_token
MOSTRO_ESCROW_ENABLED=true
MOSTRO_FEE_PERCENTAGE=1
```

## Uso

```typescript
import { MostroEscrow } from './escrow';

const escrow = new MostroEscrow({
  botToken: process.env.MOSTRO_BOT_TOKEN,
  feePercentage: 1
});

// Crear escrow
const escrowId = await escrow.create({
  buyerNpub: 'npub1...',
  sellerNpub: 'npub1...',
  amount: 50000,
  description: 'Tacos de cochinita'
});

// Liberar escrow
await escrow.release(escrowId);
```

## Documentación

- [Mostro Documentation](https://mostro.network)
- [NIP-69: Mostro](https://github.com/nostr-protocol/nips/blob/master/69.md)
