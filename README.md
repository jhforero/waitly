# Waitly

Aplicación de lista de espera (waitlist) construida como monorepo con Cloudflare Workers. Proyecto del curso de **Cloudflare Workers en Platzi**.

## ¿Para qué sirve?

Permite capturar correos de usuarios interesados antes del lanzamiento de un producto o curso. El usuario ingresa su email, el frontend lo envía al backend, y el backend lo registra (actualmente con un mock listo para conectar a una base de datos real).

## Tecnologías

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19 + TypeScript + Vite |
| Backend | Hono + TypeScript |
| Deploy | Cloudflare Workers + Assets |
| Dev tools | Wrangler, ESLint, concurrently |

## Estructura del proyecto

```
waitly/
├── package.json          # Scripts para correr ambos servicios en paralelo
│
├── frontend/             # Aplicación React servida como Worker estático
│   ├── src/
│   │   ├── App.tsx       # Página de waitlist (estados: idle, loading, éxito, error)
│   │   ├── App.css       # Estilos (diseño glassmorphism)
│   │   ├── main.tsx      # Entry point de React
│   │   └── index.css     # Reset global y gradiente de fondo
│   ├── worker/
│   │   └── index.ts      # Worker stub para servir los assets
│   ├── vite.config.ts
│   ├── wrangler.jsonc    # name: waitly-frontend
│   └── package.json
│
└── backend/              # API REST con Hono sobre Cloudflare Workers
    ├── src/
    │   ├── index.ts          # App Hono: rutas + CORS middleware
    │   ├── types.ts          # Tipo Env (bindings de Cloudflare, e.g. D1)
    │   └── services/
    │       └── waitlist.ts   # Lógica de persistencia (mock → listo para D1)
    ├── wrangler.jsonc    # name: waitly-api
    └── package.json
```

## Endpoints del backend

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/health` | Verifica que el worker está activo |
| `POST` | `/waitlist` | Registra un email `{ email: string }` |

## Cómo correr el proyecto

### Requisitos

- Node.js 18+
- npm 9+

### Instalación

```bash
# 1. Instalar dependencias de la raíz
npm install

# 2. Instalar dependencias del frontend
npm install --prefix frontend

# 3. Instalar dependencias del backend
npm install --prefix backend
```

### Desarrollo

```bash
# Corre frontend y backend en paralelo
npm run dev

# O por separado:
npm run dev:frontend   # http://localhost:5173
npm run dev:backend    # http://localhost:8787
```

### Variables de entorno

El frontend usa `VITE_API_URL` para saber dónde está el backend:

```bash
# frontend/.env.development (ya incluido)
VITE_API_URL=http://localhost:8787
```

## Agregar base de datos D1

El backend está preparado para conectarse a Cloudflare D1 con tres pasos:

1. **`backend/src/types.ts`** — descomentar `DB: D1Database`
2. **`backend/wrangler.jsonc`** — agregar el binding de D1
3. **`backend/src/services/waitlist.ts`** — reemplazar el mock con la query real

```typescript
// Ejemplo de implementación con D1
await env.DB.prepare(
  "INSERT INTO waitlist (email, created_at) VALUES (?, ?)"
).bind(email, new Date().toISOString()).run();
```
