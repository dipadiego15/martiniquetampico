/**
 * Mapa de imágenes optimizadas (generadas con `npm run images`).
 * Uso: img('hero-duo') -> URL con hash lista para producción.
 */
const files = import.meta.glob('../assets/images/*.{webp,png}', {
  eager: true,
  import: 'default',
});

const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.(webp|png)$/, ''), url]),
);

export function img(name) {
  const url = byName[name];
  if (!url && import.meta.env.DEV) console.warn(`Imagen no encontrada: ${name}`);
  return url;
}
