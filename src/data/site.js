/**
 * Información del negocio. Edita aquí teléfono, horarios, redes, etc.
 * Todo el sitio lee de este archivo.
 */
export const SITE = {
  name: 'Martinique',
  fullName: 'Martinique Boutique Tampico',
  tagline: 'Tu estilo, nuestra especialidad.',
  claim: 'La tienda con más moda de todo Tamaulipas',
  description:
    'En Martinique encuentras todo para armar tu outfit perfecto: blusas, pantalones, vestidos, bolsas y accesorios que elevan cada detalle.',

  phone: {
    display: '833 217 0923',
    tel: '+528332170923',
    whatsapp: '528332170923',
  },

  address: {
    place: 'Plaza Herradura',
    street: 'Av. Miguel Hidalgo 5820, Local 19',
    area: 'Laguna de la Herradura',
    city: 'Tampico, Tamps.',
    zip: '89360',
  },

  maps: {
    query: 'Boutique Martinique Tampico, Plaza Herradura, Av. Miguel Hidalgo 5820, Tampico',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Boutique+Martinique+Tampico+Plaza+Herradura+Av.+Miguel+Hidalgo+5820+Tampico',
    waze: 'https://www.waze.com/ul?q=Boutique%20Martinique%20Tampico%20Plaza%20Herradura&navigate=yes',
  },

  social: {
    instagram: {
      handle: '@martiniquetampicooficial',
      url: 'https://www.instagram.com/martiniquetampicooficial/',
      followers: '9.7K',
    },
    // Verifica que esta sea la URL exacta de la página de Facebook.
    facebook: {
      handle: 'Martinique Tampico Oficial',
      url: 'https://www.facebook.com/search/top?q=Martinique%20Tampico%20Oficial',
    },
  },

  rating: {
    value: 4.3,
    count: 8,
    url: 'https://www.google.com/maps/search/?api=1&query=Boutique+Martinique+Tampico+Plaza+Herradura',
  },

  /** Zona horaria de Tampico (hora del centro, sin horario de verano). */
  timeZone: 'America/Monterrey',

  /** day: 0 = domingo … 6 = sábado. Horas en formato 24 h (decimales: 20.5 = 8:30 pm). */
  hours: [
    { day: 1, label: 'Lunes', open: 10, close: 21 },
    { day: 2, label: 'Martes', open: 10, close: 21 },
    { day: 3, label: 'Miércoles', open: 10, close: 21 },
    { day: 4, label: 'Jueves', open: 10, close: 21 },
    { day: 5, label: 'Viernes', open: 10, close: 21 },
    { day: 6, label: 'Sábado', open: 10, close: 21 },
    { day: 0, label: 'Domingo', open: 11, close: 20.5 },
  ],

  credits: { name: 'AIXPRO', url: 'https://aixpro.dev' },
};

export const NAV_LINKS = [
  { href: '#nosotras', label: 'Nosotras' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#colecciones', label: 'Colecciones' },
  { href: '#arma-tu-look', label: 'Arma tu look' },
  { href: '#holiday', label: 'Holiday' },
  { href: '#galeria', label: 'Galería' },
  { href: '#visitanos', label: 'Visítanos' },
];
