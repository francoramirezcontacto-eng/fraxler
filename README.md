# FRAXLER

Sitio corporativo de tecnología y marketing digital.

## Desarrollo

Requiere Node.js 22.12 o superior y npm.

```sh
npm ci
npm run dev
```

Abrir http://127.0.0.1:5173. Los cambios se actualizan al guardar.

## Validación

```sh
npx tsc --noEmit
npm test
npm run build
```

## Estructura

- `src/routes`: páginas y metadatos.
- `src/components/site`: componentes y fondos interactivos.
- `src/lib/site.ts`: servicios, proyectos y contacto.
- `src/assets`: imágenes y logos locales.
- `public`: archivos públicos.

React, TanStack Start, Tailwind CSS y Vite conforman la aplicación. La configuración usa directamente sus plugins. Nitro genera la salida de producción para Cloudflare en `.output`; compilar no publica el sitio.
