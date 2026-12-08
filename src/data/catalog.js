/** Contenido editorial del sitio: colecciones, looks, paletas y galerías. */

export const MARQUEE_ITEMS = [
  'New Arrivals',
  'Classic Chic',
  'Holiday Edition',
  'Envíos a todo México',
  'Plaza Herradura · Tampico',
  'Timeless Elegance',
];

export const TRENDING_TONES = [
  { id: 'ivory', name: 'Ivory Pearl', note: 'Lamé perlado con cuello bordado', image: 'tone-ivory', product: 'blouse-ivory', color: '#EDE3D3' },
  { id: 'cocoa', name: 'Cocoa Satin', note: 'Satín chocolate con botones joya', image: 'tone-cocoa', product: 'blouse-cocoa', color: '#6B4130' },
  { id: 'chartreuse', name: 'Chartreuse', note: 'Capa fluida con flores en relieve', image: 'tone-chartreuse', product: 'blouse-chartreuse', color: '#A89A1E' },
];

export const COLLECTIONS = [
  { id: 'vestidos', title: 'Vestidos', subtitle: 'Para cada ocasión especial', image: 'look-olive-gown' },
  { id: 'conjuntos', title: 'Conjuntos', subtitle: 'Outfits completos, cero estrés', image: 'zebra-cape-set' },
  { id: 'blusas', title: 'Blusas', subtitle: 'Satín, lamé y lentejuela', image: 'look-sequin-blouse' },
  { id: 'bolsas', title: 'Bolsas', subtitle: 'Timeless elegance', image: 'acc-gold-moon-bag' },
  { id: 'accesorios', title: 'Accesorios', subtitle: 'El detalle que lo cambia todo', image: 'acc-gold-cuff-earrings' },
];

/** Looks completos para el “outfit builder”. */
export const LOOKS = [
  {
    id: 'olive',
    name: 'Olive Satin',
    mood: 'Gala · Noche',
    description: 'Vestido largo de satín oliva con fruncido central, cinturón metálico y accesorios dorados.',
    hero: 'look-olive-gown',
    accent: '#4B4A2C',
    pieces: [
      { name: 'Vestido satín oliva', image: 'olive-gown-flat' },
      { name: 'Clutch dorado', image: 'acc-gold-clutch' },
      { name: 'Aretes cuff', image: 'acc-gold-cuff-earrings' },
      { name: 'Cinturón dorado', image: 'detail-gold-belt' },
    ],
  },
  {
    id: 'wine',
    name: 'Wine Drape',
    mood: 'Cena · Evento',
    description: 'Jumpsuit color vino con drapeado y herraje dorado. Elegancia sin esfuerzo.',
    hero: 'wine-jumpsuit',
    accent: '#5E1A26',
    pieces: [
      { name: 'Textura crepé', image: 'detail-wine-crepe' },
      { name: 'Bolsa triángulo', image: 'acc-gold-triangle-bag' },
      { name: 'Aretes geométricos', image: 'acc-gold-square-earrings' },
      { name: 'Vestido halter vino', image: 'wine-halter-dress' },
    ],
  },
  {
    id: 'noir',
    name: 'Midnight Sparkle',
    mood: 'Fiesta · Holiday',
    description: 'Capa de gasa asimétrica sobre pantalón de cristales. El negro que brilla.',
    hero: 'noir-sparkle-set',
    accent: '#141110',
    pieces: [
      { name: 'Aretes cascada', image: 'acc-crystal-earrings' },
      { name: 'Malla de cristales', image: 'detail-crystal-mesh' },
      { name: 'Top bordado', image: 'noir-embellished-set' },
      { name: 'Aretes plata', image: 'acc-silver-earrings' },
    ],
  },
  {
    id: 'mustard',
    name: 'Golden Lace',
    mood: 'Día · Brunch',
    description: 'Conjunto mostaza con encaje negro, bolsa croco y aretes estrella.',
    hero: 'mustard-lace-set',
    accent: '#8C7420',
    pieces: [
      { name: 'Bolsa croco', image: 'acc-croc-bag' },
      { name: 'Aretes estrella', image: 'acc-star-earrings' },
      { name: 'Encaje negro', image: 'detail-black-lace' },
      { name: 'Blusa chartreuse', image: 'blouse-chartreuse' },
    ],
  },
  {
    id: 'zebra',
    name: 'Wild Chic',
    mood: 'Statement · Tarde',
    description: 'Estampado cebra en jumpsuit, capa y falda con flecos. Atrévete a destacar.',
    hero: 'zebra-jumpsuit',
    accent: '#2A2420',
    pieces: [
      { name: 'Top drapeado + falda', image: 'zebra-fringe-set' },
      { name: 'Detalle flecos', image: 'detail-fringe' },
      { name: 'Cuello camisero', image: 'detail-zebra-collar' },
      { name: 'Lazo satinado', image: 'detail-zebra-tie' },
    ],
  },
];

/** Paleta inspirada en las campañas de la marca. */
export const PALETTE = [
  { id: 'mocha', name: 'Mocha Brown', hex: '#886549', image: 'look-mocha-satin', ink: '#FBF7F2' },
  { id: 'caramel', name: 'Caramel Beige', hex: '#B68951', image: 'acc-gold-bag-earrings', ink: '#1B1512' },
  { id: 'wine', name: 'Wine Velvet', hex: '#5E1A26', image: 'wine-halter-dress', ink: '#FBF7F2' },
  { id: 'olive', name: 'Olive Satin', hex: '#4B4A2C', image: 'olive-gown-gold', ink: '#FBF7F2' },
  { id: 'noir', name: 'Noir', hex: '#141110', image: 'sequin-halters', ink: '#FBF7F2' },
];

export const HOLIDAY_GALLERY = [
  { image: 'classic-chic', title: 'Classic Chic', caption: 'Holiday edition', size: 'tall' },
  { image: 'new-arrivals-skirts', title: 'Paillettes', caption: 'Faldas de lentejuela XL', size: 'tall' },
  { image: 'holiday-ivory-cape', title: 'Ivory Holidays', caption: 'Capa + falda nácar', size: 'wide' },
  { image: 'midnight-cape', title: 'Midnight Cape', caption: 'Capa con cristales', size: 'square' },
  { image: 'sequin-halters', title: 'Copper & Noir', caption: 'Halters de lentejuela', size: 'square' },
  { image: 'holiday-essentials', title: 'Holiday Essentials', caption: 'Básicos de temporada', size: 'tall' },
  { image: 'sequin-skirts', title: 'Gold Rush', caption: 'Paillettes cobre, noir y oro', size: 'tall' },
  { image: 'look-sequin-blouse', title: 'Shine On', caption: 'Blusa de malla y lentejuela', size: 'tall' },
];

export const BAGS = [
  { name: 'Classic Cocoa', detail: 'Piel grabada · herrajes dorados', image: 'bag-cocoa' },
  { name: 'Bordeaux', detail: 'Piel lisa · candado y clochette', image: 'bag-wine' },
  { name: 'Golden Buckle', detail: 'Metalizada con cadena', image: 'acc-gold-bag-earrings' },
  { name: 'Moon Clutch', detail: 'Espejo dorado con cadena', image: 'acc-gold-moon-bag' },
];

export const TESTIMONIALS = [
  { quote: 'Me gustó mucho la atención de la señorita que me atendió y la ropa está muy bonita.', author: 'Eu Eg', source: 'Google' },
  { quote: 'Fui hoy por primera vez a comprar un vestido que ocupaba para una reunión.', author: 'Madeline León Estrada', source: 'Google' },
];
