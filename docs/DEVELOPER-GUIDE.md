# 🛠️ Guía para Desarrolladores - Tianguis Bitcoin Mérida

Esta guía te ayudará a contribuir al desarrollo de Tianguis Bitcoin Mérida.

## 📋 Requisitos Previos

### Conocimientos Necesarios

- **TypeScript/JavaScript**: Nivel intermedio
- **React**: Nivel intermedio
- **Next.js**: Nivel básico
- **Docker**: Nivel básico
- **Git**: Nivel básico

### Herramientas

- **Node.js**: 18+
- **pnpm**: 8+
- **Docker**: 20+
- **Docker Compose**: 2+
- **Git**: 2+
- **VSCode**: Recomendado

## 🚀 Configuración del Entorno

### 1. Clonar Repositorio

```bash
git clone https://github.com/tu-org/tianguis-bitcoin-merida.git
cd tianguis-bitcoin-merida
```

### 2. Instalar Dependencias

```bash
pnpm install
```

### 3. Configurar Variables de Entorno

```bash
cp .env.example .env
nano .env
```

### 4. Iniciar Servicios

```bash
# Iniciar servicios Docker
docker-compose up -d

# Iniciar frontend en modo desarrollo
pnpm dev
```

### 5. Verificar

```bash
# Verificar servicios
docker-compose ps

# Verificar frontend
curl http://localhost:3000
```

## 📁 Estructura del Proyecto

```
tianguis-bitcoin-merida/
├── core/                    # Infraestructura base
│   ├── docker-compose.yml   # Orquestación de servicios
│   ├── relay/               # Nostr Relay (strfry)
│   ├── lnbits/              # LNbits (Lightning)
│   └── proxy/               # Caddy (Proxy)
├── frontend/                # Marketplace (Next.js)
│   ├── shopstr-fork/        # Frontend principal
│   │   ├── app/             # App Router (Next.js 15)
│   │   ├── components/      # Componentes React
│   │   ├── lib/             # Utilidades
│   │   └── public/          # Assets estáticos
│   └── theme/               # Branding
├── curation/                # Gestión de merchants
│   ├── curated-merchants.json
│   └── scripts/
├── payments/                # Motor de pagos
│   ├── fee-engine/          # Cálculo de fees
│   └── handlers/            # Webhooks
├── extras/                  # Módulos opcionales
├── docs/                    # Documentación
└── scripts/                 # Scripts de deploy
```

## 🧩 Componentes Principales

### Frontend (Next.js)

**Ubicación**: `frontend/shopstr-fork/`

**Tecnologías**:
- Next.js 15 (App Router)
- React 19
- TypeScript
- TailwindCSS

**Estructura**:
```
app/
├── page.tsx                 # Home
├── merchants/[npub]/page.tsx # Perfil de merchant
├── products/[id]/page.tsx   # Detalle de producto
└── dashboard/page.tsx       # Dashboard de merchant

components/
├── MerchantCard.tsx         # Card de merchant
├── ProductCard.tsx          # Card de producto
├── PayButton.tsx            # Botón de pago
├── NWCConnector.tsx         # Conexión NWC
├── MeridaMap.tsx            # Mapa interactivo
└── FeeDisplay.tsx           # Display de fees

lib/
├── nostr.ts                 # Utilidades Nostr
├── nwc.ts                   # Utilidades NWC
├── lightning.ts             # Utilidades Lightning
└── merida-curation.ts       # Lista curada
```

### Nostr Relay (strfry)

**Ubicación**: `core/relay/`

**Configuración**: `config.toml`

**Puerto**: 8080

**Funcionalidades**:
- Almacenar eventos Nostr
- Distribuir eventos a clientes
- Validar eventos según protocolo

### LNbits

**Ubicación**: `core/lnbits/`

**Configuración**: `config/lnbits.env`

**Puerto**: 5000

**Funcionalidades**:
- Crear facturas Lightning
- Procesar pagos
- Gestionar wallets

### Caddy Proxy

**Ubicación**: `core/proxy/`

**Configuración**: `Caddyfile`

**Puerto**: 80, 443

**Funcionalidades**:
- Terminación SSL/TLS
- Load balancing
- Rate limiting

## 🔧 Desarrollo

### Crear un Componente

```tsx
// components/MyComponent.tsx
import { FC } from 'react';

interface MyComponentProps {
  title: string;
  description?: string;
}

export const MyComponent: FC<MyComponentProps> = ({ 
  title, 
  description 
}) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold">{title}</h2>
      {description && (
        <p className="text-gray-600">{description}</p>
      )}
    </div>
  );
};
```

### Crear una API Route

```typescript
// app/api/my-route/route.ts
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  return NextResponse.json({ 
    message: 'Hello World' 
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ 
    success: true,
    data: body 
  });
}
```

### Crear un Script

```typescript
// scripts/my-script.ts
import * as fs from 'fs';

interface Config {
  key: string;
  value: string;
}

function loadConfig(): Config {
  const data = fs.readFileSync('config.json', 'utf8');
  return JSON.parse(data);
}

function main(): void {
  const config = loadConfig();
  console.log('Config:', config);
}

main();
```

## 🧪 Testing

### Ejecutar Tests

```bash
# Ejecutar todos los tests
pnpm test

# Ejecutar tests en modo watch
pnpm test:watch

# Ejecutar tests con coverage
pnpm test:coverage
```

### Crear un Test

```typescript
// __tests__/my-component.test.tsx
import { render, screen } from '@testing-library/react';
import { MyComponent } from '../components/MyComponent';

describe('MyComponent', () => {
  it('renders title', () => {
    render(<MyComponent title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('renders description', () => {
    render(
      <MyComponent 
        title="Test" 
        description="Test Description" 
      />
    );
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });
});
```

## 📝 Código de Estilo

### TypeScript

- Usa `const` en lugar de `let` cuando sea posible
- Usa tipos explícitos en funciones públicas
- Usa interfaces para objetos
- Usa enums para valores constantes

### React

- Usa componentes funcionales
- Usa hooks para lógica
- Usa TypeScript para props
- Usa TailwindCSS para estilos

### Naming

- **Componentes**: PascalCase (`MyComponent`)
- **Funciones**: camelCase (`myFunction`)
- **Variables**: camelCase (`myVariable`)
- **Archivos**: kebab-case (`my-component.tsx`)
- **Directorios**: kebab-case (`my-directory/`)

### Formato

```typescript
// ✅ Correcto
const MyComponent: FC<MyComponentProps> = ({ 
  title, 
  description 
}) => {
  const [count, setCount] = useState(0);
  
  const handleClick = () => {
    setCount(count + 1);
  };
  
  return (
    <div className="p-4">
      <h1>{title}</h1>
      <p>{description}</p>
      <button onClick={handleClick}>
        Count: {count}
      </button>
    </div>
  );
};

// ❌ Incorrecto
const myComponent = (props) => {
  const [count,setCount]=useState(0)
  const handleClick=()=>{setCount(count+1)}
  return <div className="p-4"><h1>{props.title}</h1><p>{props.description}</p><button onClick={handleClick}>Count:{count}</button></div>
}
```

## 🔍 Debugging

### Frontend

```bash
# Iniciar en modo debug
pnpm dev:debug

# Abrir DevTools en navegador
# Chrome: F12 o Cmd+Option+I
# Firefox: F12 o Cmd+Option+I
```

### Backend

```bash
# Ver logs de servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f relay

# Acceder a un contenedor
docker-compose exec relay sh
```

### Base de Datos

```bash
# Acceder a PostgreSQL
docker-compose exec db psql -U tianguis -d tianguis_db

# Ver tablas
\dt

# Ver datos
SELECT * FROM users LIMIT 10;
```

## 🚀 Deploy

### Desarrollo

```bash
# Iniciar servicios
docker-compose up -d

# Iniciar frontend
pnpm dev
```

### Staging

```bash
# Build de producción
pnpm build

# Iniciar en modo producción
pnpm start
```

### Producción

```bash
# Deploy en Contabo
pnpm deploy
```

Ver [Guía de Deploy](DEPLOYMENT-contabo.md) para más detalles.

## 🤝 Contribuir

### Flujo de Contribución

1. **Fork** el repositorio
2. **Crear** una rama para tu feature
3. **Hacer** tus cambios
4. **Ejecutar** tests
5. **Enviar** un Pull Request

### Crear una Rama

```bash
# Crear rama para feature
git checkout -b feature/my-feature

# Crear rama para bug fix
git checkout -b fix/my-bug-fix

# Crear rama para documentación
git checkout -b docs/my-docs
```

### Hacer Commit

```bash
# Agregar cambios
git add .

# Hacer commit
git commit -m "feat: add my feature"

# Push a tu rama
git push origin feature/my-feature
```

### Mensajes de Commit

Usa [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Nueva feature
- `fix:` Bug fix
- `docs:` Documentación
- `style:` Formato de código
- `refactor:` Refactorización
- `test:` Tests
- `chore:` Mantenimiento

**Ejemplos**:
```
feat: add merchant approval system
fix: resolve payment webhook issue
docs: update deployment guide
style: format code with prettier
refactor: extract fee calculation logic
test: add unit tests for fee calculator
chore: update dependencies
```

### Pull Request

1. **Descripción**: Explica qué hiciste
2. **Screenshots**: Si es UI
3. **Tests**: Asegúrate que pasan
4. **Documentación**: Actualiza si es necesario

**Template**:
```markdown
## Descripción

Breve descripción de los cambios

## Tipo de Cambio

- [ ] Bug fix
- [ ] Nueva feature
- [ ] Breaking change
- [ ] Documentación

## Cómo Probar

1. Paso 1
2. Paso 2
3. Paso 3

## Screenshots

Si aplica

## Checklist

- [ ] Tests pasan
- [ ] Código formateado
- [ ] Documentación actualizada
- [ ] No breaking changes
```

## 📚 Recursos

### Documentación

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

### Herramientas

- [VSCode](https://code.visualstudio.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop)
- [Postman](https://www.postman.com/)
- [GitHub Desktop](https://desktop.github.com/)

### Comunidad

- **Telegram**: [@tianguis_bitcoin](https://t.me/tianguis_bitcoin)
- **GitHub Issues**: Para bugs y features
- **GitHub Discussions**: Para preguntas

## 🆘 Problemas Comunes

### No puedo instalar dependencias

```bash
# Limpiar cache
pnpm clean

# Reinstalar
pnpm install

# Si persiste, eliminar node_modules
rm -rf node_modules
pnpm install
```

### No puedo iniciar servicios

```bash
# Verificar logs
docker-compose logs

# Reiniciar servicios
docker-compose restart

# Reconstruir servicios
docker-compose build --no-cache
docker-compose up -d
```

### No puedo hacer build

```bash
# Verificar errores
pnpm build

# Limpiar cache
pnpm clean

# Reinstalar
pnpm install
pnpm build
```

### Tests fallan

```bash
# Ejecutar tests
pnpm test

# Verificar cobertura
pnpm test:coverage

# Limpiar cache
pnpm test:clean
pnpm test
```

## 📞 Contacto

Si tienes preguntas o necesitas ayuda:

- **Telegram**: 
- **Email**: 
- **GitHub Issues**: 

---

**"Bitcoin es para todos"** 🌽⚡
