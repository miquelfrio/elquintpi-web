# El Quint Pi · web estática (sin WordPress)

Web de [elquintpi.es](https://elquintpi.es) sin WordPress: HTML estático rápido, con las secciones de
Trufiturismo, Retiros, Excursiones y Reservas.

## Estructura

| Ruta | Qué es |
|---|---|
| `config.json` | **Datos de contacto** (WhatsApp, teléfono, email, titular, NIF, número de registro turístico (`registro`), redes). Rellénalos y vuelve a generar. |
| `src/pages.mjs` | Textos de Inicio, La Casuta, Productos, Nosotros, Contacto, aviso legal y privacidad. |
| `src/landings/*/App.jsx` | Secciones interactivas: trufiturismo, retiros, excursiones y reservas. |
| `public/assets/` | Imágenes (WebP optimizado), fuentes locales y CSS. |
| `build.mjs` | Genera la web final en `dist/`. |

## Generar la web

```bash
npm install
npm run build      # crea dist/
npm run serve      # vista previa local
```

## Publicar en Cloudflare (Workers, una sola vez)

El proyecto está conectado como Worker `elquintpi-web`: *Build command* `npm run build`, *Deploy command* `npx wrangler deploy` (usa `wrangler.jsonc`, que publica `dist/`). Cada cambio en `main` se publica solo.

### Alternativa: Cloudflare Pages

1. Entra en Cloudflare → *Workers & Pages* → *Create* → *Pages* → *Connect to Git*.
2. Elige este repositorio.
3. Configuración: *Build command* `npm run build` · *Build output directory* `dist` · variable `NODE_VERSION` = `22`.
4. Guarda. Cada cambio que se suba a la rama `main` se publica solo.
5. Cuando la hayas revisado en la dirección `*.pages.dev`, en *Custom domains* añade `elquintpi.es` y `www.elquintpi.es`
   (esto cambia el DNS: hazlo después de tener la copia de seguridad de WordPress).

`dist/_redirects` y `dist/_headers` ya llevan las redirecciones 301 de las direcciones antiguas
(`/shop/` → `/productos/`, `/about/` → `/nosotros/`, `/escursiones/` → `/excursiones/`) y la caché.
Si en lugar de Cloudflare se sube `dist/` a un hosting Apache, `dist/.htaccess` hace lo mismo.

## Reservas

No hay pagos ni base de datos: la página de reservas prepara la solicitud (fechas, pack, extras, total
orientativo) y la envía por WhatsApp o email (según `config.json`). La disponibilidad se confirma a mano.
