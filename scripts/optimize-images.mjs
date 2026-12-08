/**
 * Optimiza las fotos originales de /assets y genera las imágenes del sitio
 * en /src/assets/images (WebP). Además de convertir, recorta piezas de los
 * collages (texturas, accesorios, prendas) para obtener imágenes nuevas.
 *
 * Mejora de calidad: reducción de ruido JPEG (mediana), escalado 2x con
 * Lanczos3, máscara de enfoque y un ligero ajuste de contraste/color.
 *
 * Uso: npm run images
 */
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = path.join(ROOT, 'assets', 'imágenes');
const LOGO_DIR = path.join(ROOT, 'assets', 'logo');
const OUT_DIR = path.join(ROOT, 'src', 'assets', 'images');
const PUBLIC_DIR = path.join(ROOT, 'public');

/** Recorte de un círculo de detalle: cuadrado inscrito (evita el borde blanco). */
const circle = (cx, cy, r) => {
  const side = Math.round(r * 1.38);
  return [Math.round(cx - side / 2), Math.round(cy - side / 2), side, side];
};
/** Recorte de un recuadro con un pequeño margen interno. */
const box = (x1, y1, x2, y2, inset = 6) => [x1 + inset, y1 + inset, x2 - x1 - inset * 2, y2 - y1 - inset * 2];

/**
 * id del archivo (sufijo de la captura) -> salidas.
 * crop: [left, top, width, height] en px de la imagen original. Sin crop = completa.
 */
const JOBS = {
  123537: [{ out: 'look-sequin-blouse' }],
  123546: [
    { out: 'zebra-jumpsuit', crop: [40, 40, 395, 790] },
    { out: 'detail-zebra-collar', crop: circle(520, 258, 106) },
    { out: 'detail-zebra-tie', crop: circle(515, 540, 108) },
  ],
  123556: [
    { out: 'zebra-fringe-set', crop: [30, 10, 340, 860] },
    { out: 'detail-drape-neck', crop: circle(487, 262, 118) },
    { out: 'detail-fringe', crop: circle(487, 545, 118) },
  ],
  123620: [
    { out: 'zebra-cape-set', crop: [30, 15, 320, 795] },
    { out: 'detail-cape-stripe', crop: circle(472, 262, 112) },
  ],
  123641: [
    { out: 'midnight-cape', crop: [70, 255, 300, 430] },
    { out: 'detail-diamond-mesh', crop: box(362, 338, 506, 508, 4) },
  ],
  123647: [
    { out: 'olive-gown-flat', crop: [25, 30, 280, 840] },
    { out: 'acc-gold-cuff-earrings', crop: box(352, 68, 582, 250) },
    { out: 'acc-gold-clutch', crop: box(352, 265, 582, 462) },
    { out: 'detail-olive-satin', crop: box(352, 478, 582, 635) },
    { out: 'detail-gold-belt', crop: box(352, 650, 582, 845) },
  ],
  123709: [{ out: 'look-olive-gown' }],
  123720: [
    { out: 'mustard-lace-set', crop: [10, 30, 315, 840] },
    { out: 'acc-star-earrings', crop: box(344, 68, 578, 252) },
    { out: 'acc-croc-bag', crop: box(344, 265, 578, 462) },
    { out: 'detail-black-lace', crop: box(344, 475, 578, 637) },
  ],
  123732: [
    { out: 'sequin-halters', crop: [0, 150, 510, 690] },
    { out: 'detail-copper-sequin', crop: box(517, 205, 639, 450, 3) },
  ],
  123740: [{ out: 'new-arrivals-skirts' }],
  123746: [
    { out: 'sequin-skirts', crop: [20, 50, 440, 819] },
    { out: 'detail-gold-paillette', crop: circle(540, 748, 82) },
  ],
  123759: [
    { out: 'noir-sparkle-set', crop: [40, 50, 320, 820] },
    { out: 'acc-crystal-earrings', crop: box(376, 128, 582, 385) },
    { out: 'detail-crystal-mesh', crop: box(376, 600, 582, 840) },
  ],
  123808: [
    { out: 'wine-halter-dress', crop: [0, 40, 350, 760] },
    { out: 'acc-gold-moon-bag', crop: box(360, 115, 585, 480) },
    { out: 'detail-wine-beading', crop: box(360, 497, 585, 790) },
  ],
  123816: [
    { out: 'noir-embellished-set', crop: [40, 25, 240, 845] },
    { out: 'acc-silver-earrings', crop: box(326, 124, 568, 312) },
    { out: 'detail-embroidery', crop: box(326, 330, 568, 563) },
    { out: 'detail-leather', crop: box(326, 583, 568, 815) },
  ],
  123829: [{ out: 'hero-duo' }],
  123837: [
    { out: 'wine-jumpsuit', crop: [408, 60, 259, 807] },
    { out: 'detail-wine-crepe', crop: box(10, 70, 197, 302, 8) },
    { out: 'acc-gold-triangle-bag', crop: [95, 310, 205, 200] },
    { out: 'acc-gold-square-earrings', crop: [105, 690, 175, 170] },
  ],
  123843: [
    { out: 'olive-gown-gold', crop: [345, 50, 338, 815] },
    { out: 'acc-woven-clutch', crop: [55, 395, 265, 165] },
    { out: 'acc-gold-hoops', crop: [65, 700, 210, 150] },
  ],
  123855: [{ out: 'look-mocha-satin', crop: [0, 0, 405, 875] }],
  123902: [{ out: 'mocha-jumpsuit', crop: [0, 95, 523, 765] }],
  123911: [{ out: 'acc-gold-bag-earrings', crop: [0, 110, 665, 650] }],
  123918: [{ out: 'classic-chic' }],
  123926: [{ out: 'holiday-essentials' }],
  123938: [
    { out: 'trending-tones' },
    { out: 'tone-ivory', crop: [0, 125, 200, 670] },
    { out: 'tone-cocoa', crop: [200, 125, 222, 670] },
    { out: 'tone-chartreuse', crop: [420, 125, 188, 670] },
  ],
  123944: [{ out: 'blouse-ivory', crop: [0, 0, 600, 857] }],
  123951: [{ out: 'blouse-cocoa', crop: [0, 0, 575, 867] }],
  123958: [{ out: 'blouse-chartreuse', crop: [0, 0, 605, 869] }],
  124010: [{ out: 'bags-new-arrivals' }],
  124019: [{ out: 'bag-cocoa', crop: [100, 240, 689, 660], clean: true }],
  124024: [{ out: 'bag-wine', crop: [95, 240, 685, 660], clean: true }],
  124045: [{ out: 'shopping-cart', crop: [0, 150, 487, 633] }],
  124057: [{ out: 'holiday-ivory-cape', crop: [0, 70, 509, 600] }],
};

/**
 * Unifica el fondo de las fotos de producto: sustituye el bloque gris,
 * las líneas decorativas y el blanco por un tono marfil uniforme.
 */
async function cleanBackground(image, bg = [246, 241, 235]) {
  const { data, info } = await image.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const at = (x, y) => (y * width + x) * 3;
  const isNeutral = (i) => Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]) < 16;
  const isDark = (i) => isNeutral(i) && data[i] < 90;

  // Detecta filas/columnas que son líneas decorativas (mayoría de píxeles oscuros neutros).
  const lineRows = new Set();
  const lineCols = new Set();
  for (let y = 0; y < height; y++) {
    let n = 0;
    for (let x = 0; x < width; x++) if (isDark(at(x, y))) n++;
    if (n > width * 0.35) lineRows.add(y);
  }
  for (let x = 0; x < width; x++) {
    let n = 0;
    for (let y = 0; y < height; y++) if (isDark(at(x, y))) n++;
    if (n > height * 0.35) lineCols.add(x);
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = at(x, y);
      if (!isNeutral(i)) continue;
      const v = data[i];
      const nearLine = [-1, 0, 1].some((d) => lineRows.has(y + d) || lineCols.has(x + d));
      const onLine = nearLine && v < 210;
      if (onLine || v > 90) {
        data[i] = bg[0];
        data[i + 1] = bg[1];
        data[i + 2] = bg[2];
      }
    }
  }
  return sharp(data, { raw: { width, height, channels: 3 } });
}

/** Ancho máximo de salida (px). */
const MAX_WIDTH = 1600;

/**
 * Mejora de calidad en dos pasos (cada paso se materializa para respetar el orden):
 * 1) mediana 3x3 para limpiar artefactos de compresión,
 * 2) escalado 2x Lanczos3 + enfoque + contraste suave.
 */
async function enhance(image) {
  const denoised = await image.median(3).png().toBuffer();
  const { width } = await sharp(denoised).metadata();
  const target = Math.min(width * 2, MAX_WIDTH);
  return sharp(denoised)
    .resize({ width: target, kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2, m1: 0.6, m2: 2.4, x1: 2, y2: 12, y3: 20 })
    .modulate({ saturation: 1.04 })
    .linear(1.04, -4)
    .webp({ quality: 88, effort: 6, smartSubsample: true });
}

async function processImages() {
  await mkdir(OUT_DIR, { recursive: true });
  const files = await readdir(SRC_DIR);
  let count = 0;

  for (const [id, outputs] of Object.entries(JOBS)) {
    const file = files.find((f) => f.includes(id));
    if (!file) {
      console.warn(`⚠  No se encontró la imagen ${id}`);
      continue;
    }
    for (const { out, crop, clean } of outputs) {
      let img = sharp(path.join(SRC_DIR, file));
      if (crop) {
        const [left, top, width, height] = crop;
        img = img.extract({ left, top, width, height });
      }
      if (clean) img = await cleanBackground(img);
      const pipeline = await enhance(img);
      await pipeline.toFile(path.join(OUT_DIR, `${out}.webp`));
      count++;
    }
  }
  console.log(`✓ ${count} imágenes generadas en src/assets/images`);
}

/** Convierte el logo (negro sobre blanco) a PNG con transparencia + og image. */
async function processLogo() {
  const [file] = (await readdir(LOGO_DIR)).filter((f) => f.endsWith('.png'));
  const input = path.join(LOGO_DIR, file);
  // Recorta el área del texto (descarta el borde gris de la captura).
  const cropped = sharp(input).extract({ left: 20, top: 175, width: 400, height: 110 });
  const { data, info } = await cropped
    .clone()
    .greyscale()
    .resize({ width: 1600, kernel: 'lanczos3' })
    .blur(1.1)
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Luminancia -> alfa con curva de contraste: bordes nítidos tras el escalado.
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const ink = (255 - data[i]) / 255; // 0 = papel, 1 = tinta
    const t = Math.min(1, Math.max(0, (ink - 0.32) / 0.3)); // umbral suave
    rgba[i * 4 + 3] = Math.round(t * t * (3 - 2 * t) * 255); // smoothstep
  }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim()
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'logo.png'));

  // Imagen para compartir en redes (Open Graph 1200x630).
  const hero = files => files.find((f) => f.includes('123829'));
  const heroFile = hero(await readdir(SRC_DIR));
  const logoBuf = await sharp(path.join(OUT_DIR, 'logo.png')).resize({ width: 520 }).toBuffer();
  const photo = await sharp(path.join(SRC_DIR, heroFile)).resize(520, 630, { fit: 'cover', position: 'top' }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#EFE5DA' } })
    .composite([
      { input: photo, left: 680, top: 0 },
      { input: logoBuf, left: 90, top: 270 },
    ])
    .jpeg({ quality: 86 })
    .toFile(path.join(PUBLIC_DIR, 'og-image.jpg'));

  console.log('✓ Logo transparente y og-image generados');
}

await mkdir(PUBLIC_DIR, { recursive: true });
await processImages();
await processLogo();
