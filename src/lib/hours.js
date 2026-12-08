import { SITE } from '@/data/site';

/** Hora actual en Tampico como { day, hour } (hour decimal). */
export function nowInStore(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SITE.timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return { day: days.indexOf(get('weekday')), hour: Number(get('hour')) + Number(get('minute')) / 60 };
}

/** 20.5 -> "8:30 pm" */
export function formatHour(value) {
  const h = Math.floor(value);
  const m = Math.round((value - h) * 60);
  const suffix = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${suffix}`;
}

/** Estado de la tienda: abierta/cerrada y texto descriptivo. */
export function getStoreStatus(date = new Date()) {
  const { day, hour } = nowInStore(date);
  const today = SITE.hours.find((h) => h.day === day);

  if (today && hour >= today.open && hour < today.close) {
    const closingSoon = today.close - hour <= 1;
    return {
      open: true,
      today: day,
      label: closingSoon ? 'Cierra pronto' : 'Abierto ahora',
      detail: `Cierra a las ${formatHour(today.close)}`,
    };
  }

  // Próxima apertura: hoy más tarde o el siguiente día.
  if (today && hour < today.open) {
    return { open: false, today: day, label: 'Cerrado', detail: `Abre hoy a las ${formatHour(today.open)}` };
  }
  const next = SITE.hours.find((h) => h.day === (day + 1) % 7);
  return { open: false, today: day, label: 'Cerrado', detail: `Abre mañana a las ${formatHour(next.open)}` };
}
