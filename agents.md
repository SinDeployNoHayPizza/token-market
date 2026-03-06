## Contexto del proyecto `token-market`

Este archivo resume **de qué va el proyecto, cómo está montado y qué reglas / buenas prácticas** se deben seguir al tocar el código para agentes de IA.

---

### 1. Comandos de Build / Lint / Test

| Comando | Descripción |
|---------|-------------|
| `bun install` | Instalar dependencias |
| `bun dev` | Iniciar servidor de desarrollo (puerto 3000) |
| `bun build` | Compilar para producción |
| `bun start` | Iniciar servidor de producción |
| `bun lint` | Ejecutar ESLint |

**Running a Single Test**: No hay framework de tests configurado actualmente.

---

### 2. Descripción general

- Aplicación Next.js (App Router, carpeta `src/app`) que actúa como:
  - Landing de un mercado de tokens/cripto.
  - Pequeña app con autenticación y dashboard de usuario.
- El foco está en:
  - Autenticación (Google OAuth, email/password).
  - Integración Web3 (conexión de wallet) para futuras funciones de trading on‑chain.

### 3. Stack técnico

- **Framework**: Next.js 16 (App Router).
- **Lenguaje**: TypeScript.
- **Estilos**: Tailwind CSS 4 (clases `bg-…`, `text-…`, etc.).
- **Auth**: `next-auth` v4 con:
  - Proveedor Google.
  - Proveedor Credentials (email/password).
- **Base de datos**:
  - Postgres (Neon) con `drizzle-orm` y `@auth/drizzle-adapter`.
  - Esquema en `src/lib/db/schema.ts`.
- **Web3**:
  - `wagmi`, `viem` y `@rainbow-me/rainbowkit` para conexión de wallets EVM.
- **Runtime DB**: cliente Neon en `src/lib/db/index.ts`.

### 4. Estructura relevante

- `src/app/layout.tsx`: layout raíz, aplica fuentes y envuelve la app con `Providers`.
- `src/components/Providers.tsx`:
  - Envuelve con `SessionProvider` (NextAuth).
  - Envuelve con `Web3Provider` (Wagmi + RainbowKit + React Query).
- `src/app/page.tsx`: home principal (landing) con:
  - `Header` (logo, navegación, login / wallet).
  - `Hero`, `MarketTable`, secciones DEX, features, `Footer`.
- `src/components/Header.tsx`:
  - Usa `useSession` para saber si hay usuario autenticado.
  - Si **no** hay sesión: muestra botón de login (`/login`) y botón de wallet (`ConnectButton`).
  - Si **hay** sesión: muestra `ConnectButton` y menú de usuario (`UserMenu`).
- `src/app/login/page.tsx`:
  - Flujo de login/registro:
    - Botón “Continue with Google”.
    - Formulario email/password con modos `login` y `register`.
    - Botón `ConnectButton` como opción Web3 en la página de login.
- `src/app/dashboard/page.tsx` + `src/components/dashboard/UserDashboard.tsx`:
  - Página protegida (`getServerSession` + `authOptions`).
  - Muestra perfil de usuario y estado de wallet, permite sincronizar la wallet conectada con la cuenta.

### 5. Autenticación y modelo de usuario

- Configuración en `src/lib/auth/index.ts` (`authOptions`):
  - **Google**: requiere `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`.
  - **Credentials**:
    - Busca usuario por email en la tabla `users`.
    - Verifica contraseña con `bcryptjs` (`passwordHash`).
- Tabla `users` (`src/lib/db/schema.ts`) incluye:
  - `id`, `name`, `email`, `emailVerified`, `image`.
  - `passwordHash` (opcional, para login clásico).
  - `walletAddress` (opcional, wallet asociada al usuario).
- Tipos de sesión ampliados en `src/types/next-auth.d.ts`:
  - `Session.user` contiene `id`, `email`, `image`, `walletAddress`.

### 6. Rutas API clave

- `src/app/api/auth/[...nextauth]/route.ts`:
  - Handler de NextAuth (GET/POST).
- `src/app/api/auth/register/route.ts`:
  - Registro de usuario con email/password.
  - Si el email ya existe solo por OAuth, añade contraseña a ese usuario.
- `src/app/api/user/wallet/route.ts`:
  - `PATCH` para guardar/actualizar `walletAddress` del usuario autenticado.

### 7. Reglas y buenas prácticas

- **No duplicar lógica de auth**:
  - Centralizar siempre en `authOptions` y en `src/lib/auth`.
- **No tocar el esquema sin migración**:
  - Si se cambia `src/lib/db/schema.ts`, generar migración con `drizzle-kit` y aplicarla a la base de datos.
- **Mantener compatibilidad con NextAuth v4**:
  - No usar APIs de la v5 (`handlers` del nuevo formato) en este proyecto.
  - Para rutas de API, usar `NextAuth(authOptions)` como handler.
- **Web3**:
  - Usar siempre el `Web3Provider` existente.
  - Para estado de wallet en UI, usar hooks de `wagmi` (`useAccount`, etc.).
  - Para persistir la wallet en el usuario, usar `/api/user/wallet` (no escribir directamente en DB desde el cliente).
- **Estilos**:
  - Seguir el estilo dark existente (`bg-[#000000]`, bordes `#1A1A1A`, acento `#0066FF`).
  - Usar tailwind en lugar de CSS suelto donde sea posible.

---

### 8. Estilo de código y convenciones

#### Imports y path aliases

- Usar el alias `@/` para imports (configurado en `tsconfig.json`)
- **Correcto**: `import { db } from '@/src/lib/db'`
- **Incorrecto**: `import { db } from '../lib/db'`
- Orden de imports: libs externas → alias internos → relativos

```typescript
import React from 'react';
import { useSession } from 'next-auth/react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { LoginButton } from './auth/LoginButton';
```

#### Convenciones de nombres

| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Componentes | PascalCase | `Header.tsx`, `UserMenu.tsx` |
| Archivos | kebab-case | `mock-data.ts`, `auth-options.ts` |
| Variables | camelCase | `isLoading`, `walletAddress` |
| Tipos/Interfaces | PascalCase | `HeaderProps`, `UserSession` |

#### TypeScript

- Usar `readonly` para interfaces de props:
  ```typescript
  interface HeaderProps {
    readonly className?: string;
  }
  ```
- Usar `React.FC<Props>` para componentes:
  ```typescript
  export const Header: React.FC<HeaderProps> = ({ className = '' }) => { ... };
  ```

#### Componentes

- Usar **`use client`** para componentes del lado del cliente
- Componentes funcionales con arrow functions
- **No comentarios** en el código salvo que se requiera explícitamente

#### API Routes

- Usar try/catch para manejo de errores
- Devolver `NextResponse.json({ error: '...' }, { status: ... })`
- Códigos de estado HTTP:
  - `400` - Bad request
  - `401` - Unauthorized
  - `409` - Conflicto (recurso existente)
  - `500` - Error interno
- **No exponer** detalles internos de errores al cliente

```typescript
export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json({ error: 'Faltan campos' }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error en endpoint', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
```

#### Prácticas prohibidas

- **NO** commitear secrets o archivos `.env`
- **NO** escribir directamente en DB desde componentes cliente
- **NO** usar CSS modules o styled-components (solo Tailwind)
- **NO** crear lógica de auth fuera de `src/lib/auth`
- **NO** usar APIs de NextAuth v5

---

### 9. Limitaciones conocidas

- No hay lógica real de mercado/trading aún; `MarketTable`, DEX, etc. usan datos mock (`src/data/mockData.ts`).
- La parte Web3 está pensada solo para:
  - Conectar wallets.
  - Asociar una address a la cuenta de usuario.
  - Cualquier funcionalidad on‑chain futura debe respetar esta capa y no acoplarse directamente a UI.

### 10. Variables de entorno esperadas

- `DATABASE_URL`: conexión a Postgres (Neon).
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`: OAuth de Google.
- `ALCHEMY_API_KEY`: API key para Alchemy (RPC + endpoints de tokens/balances).
- `NEXTAUTH_URL`: URL base de la app (para callbacks).
- `NEXTAUTH_SECRET`: secreto de NextAuth.
- `NEXT_PUBLIC_APP_NAME`: nombre de la app mostrado en RainbowKit.
- `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID`: projectId de WalletConnect para RainbowKit.

