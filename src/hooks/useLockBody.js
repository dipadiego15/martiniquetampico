import { useEffect } from 'react';

/** Bloquea el scroll del body mientras `locked` sea true (menús, lightbox). */
export function useLockBody(locked) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}
