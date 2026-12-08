import Lenis from 'lenis';

/** Instancia única de Lenis (scroll suave) compartida por la app. */
let lenis = null;

export function initSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return lenis;
  lenis = new Lenis({ duration: 1.15, anchors: { offset: -60 }, autoRaf: true });
  return lenis;
}

export function destroySmoothScroll() {
  lenis?.destroy();
  lenis = null;
}

/** Pausa/reanuda el scroll (menús y visores a pantalla completa). */
export function setScrollLocked(locked) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}
