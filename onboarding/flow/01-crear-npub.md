# 01 - Crear tu identidad Nostr (npub)

Tu identidad en Nostr es un par de llaves criptográficas. Es como tu dirección de email y contraseña, pero más seguro.

## 🎯 Objetivo

Crear tu npub (dirección pública) y nsec (llave privada) para usar en Tianguis Bitcoin Mérida.

## 📱 Opción 1: Usando una App Móvil (Recomendado)

### Damus (iOS)

1. **Descarga Damus** desde el [App Store](https://apps.apple.com/app/damus/id1628663131)
2. **Abre la app** y toca "Create Account"
3. **Elige un nombre de usuario** (puede ser tu nombre o apodo)
4. **Guarda tu llave privada (nsec)** en un lugar seguro
5. **Copia tu npub** (dirección pública)

### Amethyst (Android)

1. **Descarga Amethyst** desde [Google Play](https://play.google.com/store/apps/details?id=com.vitorpamplona.amethyst)
2. **Abre la app** y toca "Create Account"
3. **Elige un nombre de usuario**
4. **Guarda tu llave privada (nsec)** en un lugar seguro
5. **Copia tu npub** (dirección pública)

## 💻 Opción 2: Usando una App Web

### Snort

1. **Visita** [snort.social](https://snort.social)
2. **Haz clic** en "Create Account"
3. **Elige un nombre de usuario**
4. **Guarda tu llave privada (nsec)** en un lugar seguro
5. **Copia tu npub** (dirección pública)

### Primal

1. **Visita** [primal.net](https://primal.net)
2. **Haz clic** en "Create Account"
3. **Elige un nombre de usuario**
4. **Guarda tu llave privada (nsec)** en un lugar seguro
5. **Copia tu npub** (dirección pública)

## 🔐 Seguridad de tu Llave Privada

### ⚠️ IMPORTANTE

Tu **nsec** (llave privada) es como la contraseña de tu cuenta. Si la pierdes, pierdes acceso a tu cuenta. Si alguien más la obtiene, puede controlar tu cuenta.

### ✅ Buenas Prácticas

1. **Escríbela en papel** y guárdala en un lugar seguro
2. **No la compartas** con nadie
3. **No la guardes** en archivos de texto sin protección
4. **No la envíes** por email, WhatsApp, o redes sociales
5. **Haz una copia de seguridad** en otro lugar seguro

### ❌ Malas Prácticas

1. ❌ Guardarla en notas del teléfono sin protección
2. ❌ Enviarla por email o mensajería
3. ❌ Compartirla con amigos o familia
4. ❌ Tomarle una foto y subirla a la nube
5. ❌ Usar la misma contraseña para otras cuentas

## 📝 Ejemplo de Llaves

```
npub: npub1abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567
nsec: nsec1abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567
```

- **npub**: Comparte esta dirección con otros (es pública)
- **nsec**: ¡NUNCA compartas esta llave! (es privada)

## ✅ Verifica tu Identidad

Una vez creada tu cuenta:

1. **Inicia sesión** en tu app Nostr
2. **Publica un mensaje** de prueba
3. **Verifica** que puedes ver tu perfil
4. **Copia tu npub** para usarlo en Tianguis

## 🎉 Siguiente Paso

Ahora que tienes tu identidad Nostr, el siguiente paso es configurar tu wallet Lightning.

**Siguiente**: [02 - Configurar tu wallet Lightning](02-wallet-nwc.md)

## 🆘 Problemas Comunes

### No puedo crear una cuenta

- Verifica que tienes conexión a internet
- Intenta con otra app (Damus, Amethyst, Snort, Primal)
- Reinicia la app e intenta de nuevo

### Perdí mi nsec

- Si tienes una copia de seguridad, úsala
- Si no, necesitarás crear una nueva cuenta
- Asegúrate de guardar tu nsec en un lugar seguro esta vez

### No puedo iniciar sesión

- Verifica que estás usando el nsec correcto
- Asegúrate de no tener espacios extra al copiar/pegar
- Intenta con otra app

---

**¿Listo para el siguiente paso?** → [02 - Configurar tu wallet Lightning](02-wallet-nwc.md)
