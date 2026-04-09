# Notifications Module

Sistema de notificaciones para Tianguis Bitcoin Mérida.

## Estado

✅ **Disponible** - Módulo funcional

## Descripción

Módulo de notificaciones que permite:

- Notificaciones por email
- Notificaciones por Telegram
- Notificaciones por Nostr
- Notificaciones push (PWA)

## Configuración

```bash
# Instalar dependencias
npm install nodemailer node-telegram-bot-api

# Configurar variables de entorno
cp .env.example .env
```

## Variables de Entorno

```env
# Email
NOTIFICATION_EMAIL_ENABLED=true
NOTIFICATION_EMAIL_HOST=smtp.gmail.com
NOTIFICATION_EMAIL_PORT=587
NOTIFICATION_EMAIL_USER=your_email@gmail.com
NOTIFICATION_EMAIL_PASSWORD=your_password
NOTIFICATION_EMAIL_FROM=noreply@tianguis-bitcoin-merida.com

# Telegram
NOTIFICATION_TELEGRAM_ENABLED=true
NOTIFICATION_TELEGRAM_BOT_TOKEN=your_bot_token
NOTIFICATION_TELEGRAM_CHAT_ID=your_chat_id

# Nostr
NOTIFICATION_NOSTR_ENABLED=true
NOTIFICATION_NOSTR_RELAY=wss://relay.tianguis-bitcoin-merida.com
NOTIFICATION_NOSTR_PRIVATE_KEY=your_private_key

# Push
NOTIFICATION_PUSH_ENABLED=true
NOTIFICATION_PUSH_VAPID_PUBLIC_KEY=your_public_key
NOTIFICATION_PUSH_VAPID_PRIVATE_KEY=your_private_key
```

## Uso

```typescript
import { NotificationService } from './nostr-notifications';

const notifications = new NotificationService({
  email: {
    enabled: true,
    host: process.env.NOTIFICATION_EMAIL_HOST,
    port: parseInt(process.env.NOTIFICATION_EMAIL_PORT),
    user: process.env.NOTIFICATION_EMAIL_USER,
    password: process.env.NOTIFICATION_EMAIL_PASSWORD
  },
  telegram: {
    enabled: true,
    botToken: process.env.NOTIFICATION_TELEGRAM_BOT_TOKEN,
    chatId: process.env.NOTIFICATION_TELEGRAM_CHAT_ID
  }
});

// Enviar notificación
await notifications.send({
  type: 'payment_received',
  recipient: 'user@example.com',
  data: {
    amount: 50000,
    merchant: 'Tacos Don Juan'
  }
});
```

## Tipos de Notificaciones

### Payment Notifications

- `payment_received` - Pago recibido
- `payment_sent` - Pago enviado
- `payment_failed` - Pago fallido
- `payment_pending` - Pago pendiente

### Merchant Notifications

- `merchant_approved` - Merchant aprobado
- `merchant_rejected` - Merchant rechazado
- `merchant_new_listing` - Nuevo listing publicado

### System Notifications

- `system_maintenance` - Mantenimiento del sistema
- `system_update` - Actualización del sistema
- `system_alert` - Alerta del sistema

## Templates

Los templates de notificación están en `templates/`:

- `payment-received.html` - Template de pago recibido
- `payment-sent.html` - Template de pago enviado
- `merchant-approved.html` - Template de merchant aprobado

## Documentación

- [Nodemailer](https://nodemailer.com/)
- [node-telegram-bot-api](https://github.com/yagop/node-telegram-bot-api)
- [Web Push](https://web.dev/push-notifications/)
