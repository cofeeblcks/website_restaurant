# Chancho y Parrilla — Web

Sitio público del restaurante **Chancho y Parrilla**: hero, menú, horarios, ubicación y galería.

Documentación del monorepo: [../README.md](../README.md)

## Stack

| Tecnología | Uso |
|------------|-----|
| **Vite 8** | Bundler y dev server |
| **React 19** | UI |
| **TypeScript** | Tipado |
| **React Router 7** | Rutas |
| **Tailwind CSS 4** | Estilos |
| **Axios** | Cliente HTTP |
| **@react-google-maps/api** | Mapa de ubicación |
| **@iconify/react** | Iconos |
| **pnpm** | Gestor de paquetes |

## Arquitectura

Solo lectura vía endpoints públicos de la API. Sin autenticación.

```
src/
├── pages/           # HomePage, GalleryPage
├── components/      # Hero, Products, Gallery, Map, Header, Footer…
├── lib/
│   ├── api/         # client, services, types
│   ├── config.ts    # variables VITE_*
│   ├── theme.ts     # color de marca
│   ├── schedule.ts  # horarios
│   └── gallery.ts
├── App.tsx          # definición de rutas
└── main.tsx
```

### Flujo de datos

1. Al montar `HomePage`, se solicitan en paralelo `company`, `categories`, `products` y `galeries`.
2. El color de acento se resuelve: empresa (API) → `VITE_COLOR_ACCENT` → default `#27ae60`.
3. Google Maps usa `VITE_GOOGLE_MAPS_API_KEY` y `VITE_GOOGLE_MAPS_MAP_ID`.

### Rutas

| Path | Página |
|------|--------|
| `/` | Home (hero, productos, horarios, mapa, preview galería) |
| `/galeria` | Galería completa |

### Endpoints que consume

| Método | Ruta API | Uso |
|--------|----------|-----|
| GET | `/company` | Datos de empresa, coords, links, schedules, heroes |
| GET | `/categories` | Categorías del menú |
| GET | `/products` | Productos |
| GET | `/galeries` | Álbumes e imágenes |

## Requisitos

- Node.js 20+
- pnpm
- API local en marcha (ver [../api/README.md](../api/README.md))

## Cómo iniciarlo

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Abre http://localhost:5173

### Variables de entorno

| Variable | Ejemplo | Descripción |
|----------|---------|-------------|
| `VITE_API_URL` | `http://127.0.0.1:8000/api` | Base URL de la API |
| `VITE_DASHBOARD_URL` | `http://localhost:3000` | URL del panel (si se enlaza) |
| `VITE_GOOGLE_MAPS_API_KEY` | _(tu key)_ | Google Maps |
| `VITE_GOOGLE_MAPS_MAP_ID` | `DEMO_MAP_ID` | Map ID (Advanced Markers) |
| `VITE_COLOR_ACCENT` | `#27ae60` | Fallback de color de marca |

## Scripts

```bash
pnpm dev       # Servidor de desarrollo
pnpm build     # Build producción (tsc + vite)
pnpm preview   # Preview del build
pnpm lint      # ESLint
```

## Relación con el resto del sistema

```mermaid
flowchart LR
  Web["esta web"] -->|GET públicos| API["api Laravel"]
  Dash["dashboard"] -->|Bearer CRUD| API
```
