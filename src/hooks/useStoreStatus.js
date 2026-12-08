import { useEffect, useState } from 'react';
import { getStoreStatus } from '@/lib/hours';

/** Estado abierto/cerrado que se actualiza cada minuto. */
export function useStoreStatus() {
  const [status, setStatus] = useState(() => getStoreStatus());
  useEffect(() => {
    const id = setInterval(() => setStatus(getStoreStatus()), 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}
