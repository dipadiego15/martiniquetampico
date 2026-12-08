# Martinique Boutique · Tampico

Sitio web oficial de **Martinique Boutique** (Plaza Herradura, Tampico). Hecho con React + Vite y hospedado en Cloudflare Workers (assets estáticos).

## Requisitos

- Node.js 20 o superior
- Una cuenta de Cloudflare (para desplegar)

## Scripts

| Comando           | Descripción                                                           |
| ----------------- | --------------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo en `http://localhost:5173`                     |
| `npm run build`   | Build de producción en `dist/`                                        |
| `npm run preview` | Sirve el build localmente                                             |
| `npm run lint`    | Revisa el código con ESLint                                           |
| `npm run images`  | Regenera las imágenes optimizadas a partir de `assets/`               |
| `npm run deploy`  | Compila y publica en Cloudflare (`wrangler deploy`)                   |
| `npm run cf:dev`  | Compila y sirve el sitio con el runtime de Cloudflare (`wrangler dev`) |

## Despliegue en Cloudflare

```bash
npx wrangler login     # solo la primera vez
npm run deploy
```

La configuración está en [`wrangler.jsonc`](wrangler.jsonc): sirve la carpeta `dist/` como assets estáticos, con fallback SPA. Las cabeceras de caché y seguridad están en [`public/_headers`](public/_headers).

> **Nota:** `npm run cf:dev` necesita el binario `workerd`. Si npm bloqueó su script de instalación, ejecuta `npm install-scripts approve workerd` y después `npm rebuild workerd`. `npm run deploy` no lo necesita.

## Estructura

```
├── assets/                 Fotos y logo originales (fuente, no se publican)
├── public/                 Archivos estáticos (favicon, og-image, _headers, robots.txt)
├── scripts/
│   └── optimize-images.mjs Convierte/recorta las fotos a WebP y genera el logo transparente
├── src/
│   ├── assets/images/      Imágenes optimizadas (generadas)
│   ├── components/
│   │   ├── layout/         Header y Footer
│   │   └── ui/             Componentes reutilizables (Button, Photo, Marquee, Lightbox, etc.)
│   ├── data/
│   │   ├── site.js         ← Info del negocio: teléfono, horarios, dirección, redes
│   │   ├── catalog.js      ← Contenido: manifiesto, lookbook, colecciones, looks, galería, reseñas
│   │   └── images.js       Mapa de imágenes por nombre
│   ├── hooks/              Hooks (estado abierto/cerrado, scroll, media queries)
│   ├── lib/                Utilidades (WhatsApp, horarios, scroll suave con Lenis)
│   ├── sections/           Secciones (Hero, Manifesto, Lookbook, Collections, LookBuilder, Holiday, Gallery, Reviews, Visit)
│   ├── styles/             Tokens de diseño y estilos globales
│   ├── App.jsx
│   └── main.jsx
├── index.html              SEO, Open Graph y datos estructurados (schema.org)
├── vite.config.js
└── wrangler.jsonc
```

## Editar contenido

- **Teléfono, WhatsApp, horario, dirección, redes:** `src/data/site.js`
- **Manifiesto, lookbook, colecciones, looks, galería, reseñas:** `src/data/catalog.js`
- **Colores y tipografías:** `src/styles/tokens.css`
- **Agregar fotos nuevas:** colócalas en `assets/imágenes/`, añade una entrada en `JOBS` dentro de `scripts/optimize-images.mjs`, ejecuta `npm run images` y úsalas con `img('nombre')`.

## Línea de diseño

Estilo editorial inspirado en los sitios de referencia de AIXPRO: fondos hueso/lino, secciones en espresso, acentos **vino `#7B2333`** y **latón `#B08A5B`**. Tipografía **Manrope** (light con tracking cerrado + bold para énfasis) y **Fraunces** itálica para acentos.

Estructura de la página: hero tipográfico con fotos entre las palabras → cinta → (01) manifiesto que se ilumina al hacer scroll + cifras → (02) lookbook horizontal fijo → (03) lista de colecciones con vista previa al cursor → (04) “Arma tu look” → (05) Holiday (sección oscura) → (06) galería tipo Instagram → reseñas → (07) Visítanos con mapa circular → footer “Hablemos”.

## Calidad de imagen

`npm run images` limpia artefactos de compresión (mediana), escala 2x con Lanczos3, aplica máscara de enfoque y un ajuste suave de contraste. En el sitio, el componente `Photo` añade un filtro de color y grano fino para unificar el look. Para una mejora aún mayor se pueden reemplazar los archivos de `assets/imágenes/` por versiones escaladas con IA (p. ej. Real-ESRGAN) o por las fotos originales en alta resolución y volver a correr el script.

---

Diseño y desarrollo por [AIXPRO](https://aixpro.dev).
