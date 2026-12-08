import { useEffect } from 'react';
import { setScrollLocked } from '@/lib/smoothScroll';

/** Bloquea el scroll mientras `locked` sea true (menú, lightbox). */
export function useLockBody(locked) {
  useEffect(() => {
    if (!locked) return;
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [locked]);
}
