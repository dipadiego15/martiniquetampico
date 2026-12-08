/** Contenido editorial del sitio. Las imágenes se referencian por nombre (ver data/images.js). */

export const MARQUEE_TOP = ['vestidos', 'blusas', 'conjuntos', 'bolsas', 'accesorios', 'tampico'];
export const MARQUEE_VISIT = ['ven a conocernos', 'visita la boutique', 'plaza herradura', 'envíos a todo méxico'];

/** Manifiesto: el texto se ilumina palabra por palabra; [img:nombre] inserta una foto en línea. */
export const MANIFESTO =
  'En Martinique creemos que vestirse bien es un [img:look-olive-gown] ritual diario. Elegimos vestidos, blusas, bolsas y accesorios con *carácter*, telas que se sienten y detalles que [img:detail-gold-paillette] brillan, para que cada ocasión cuente *tu* historia.';

/** Carrusel horizontal (Lookbook). shape: arch | rect */
export const LOOKBOOK = [
  { name: 'Olive Satin', note: 'Para noches de gala', image: 'look-olive-gown', shape: 'arch' },
  { name: 'Wine Drape', note: 'Drapeado y herraje dorado', image: 'wine-jumpsuit', shape: 'rect' },
  { name: 'Ivory Pearl', note: 'Lamé y cuello bordado', image: 'tone-ivory', shape: 'rect', offset: true },
  { name: 'Shine On', note: 'Malla con lentejuela', image: 'look-sequin-blouse', shape: 'arch' },
  { name: 'Mocha Satin', note: 'Todo tu look en un solo lugar', image: 'look-mocha-satin', shape: 'rect' },
  { name: 'Cocoa Satin', note: 'Botones joya', image: 'tone-cocoa', shape: 'rect', offset: true },
  { name: 'Midnight Sparkle', note: 'El negro que brilla', image: 'noir-sparkle-set', shape: 'arch' },
  { name: 'Wild Chic', note: 'Estampado statement', image: 'zebra-cape-set', shape: 'rect' },
  { name: 'Chartreuse', note: 'Capa con flores en relieve', image: 'tone-chartreuse', shape: 'rect', offset: true },
];

/** Lista editorial de colecciones (con vista previa al pasar el cursor). */
export const COLLECTIONS = [
  { title: 'Vestidos', detail: 'Gala, cóctel y día', image: 'look-olive-gown' },
  { title: 'Blusas', detail: 'Satín, lamé y lentejuela', image: 'blouse-cocoa' },
  { title: 'Conjuntos', detail: 'Outfits completos, cero estrés', image: 'mustard-lace-set' },
  { title: 'Jumpsuits', detail: 'Drapeados que estilizan', image: 'wine-jumpsuit' },
  { title: 'Bolsas', detail: 'Estructuradas, clutches y metálicas', image: 'bag-wine' },
  { title: 'Accesorios', detail: 'Aretes, brazaletes y cinturones', image: 'acc-gold-bag-earrings' },
  { title: 'Holiday edition', detail: 'Lentejuela, cristales y capas', image: 'sequin-skirts' },
];

/** “Arma tu look”: pestañas con la prenda principal y sus complementos. */
export const LOOKS = [
  {
    id: 'olive',
    name: 'Olive Satin',
    tag: 'Gala · Noche',
    hero: 'look-olive-gown',
    pieces: [
      { name: 'Vestido satín oliva', detail: 'Fruncido central, cuello alto', image: 'olive-gown-flat' },
      { name: 'Clutch dorado', detail: 'Broche joya', image: 'acc-gold-clutch' },
      { name: 'Aretes cuff', detail: 'Metal dorado pulido', image: 'acc-gold-cuff-earrings' },
      { name: 'Cinturón metálico', detail: 'Marca la cintura', image: 'detail-gold-belt' },
    ],
  },
  {
    id: 'wine',
    name: 'Wine Drape',
    tag: 'Cena · Evento',
    hero: 'wine-halter-dress',
    pieces: [
      { name: 'Jumpsuit vino', detail: 'Drapeado con herraje', image: 'wine-jumpsuit' },
      { name: 'Bolsa triángulo', detail: 'Malla dorada', image: 'acc-gold-triangle-bag' },
      { name: 'Aretes geométricos', detail: 'Cuadro dorado', image: 'acc-gold-square-earrings' },
      { name: 'Bolsa luna', detail: 'Espejo dorado con cadena', image: 'acc-gold-moon-bag' },
    ],
  },
  {
    id: 'noir',
    name: 'Midnight',
    tag: 'Fiesta · Holiday',
    hero: 'noir-sparkle-set',
    pieces: [
      { name: 'Top bordado + piel', detail: 'Pedrería floral', image: 'noir-embellished-set' },
      { name: 'Aretes cascada', detail: 'Cristales', image: 'acc-crystal-earrings' },
      { name: 'Aretes plata', detail: 'Baguettes', image: 'acc-silver-earrings' },
      { name: 'Pantalón cristal', detail: 'Malla brillante', image: 'detail-crystal-mesh' },
    ],
  },
  {
    id: 'mustard',
    name: 'Golden Lace',
    tag: 'Día · Brunch',
    hero: 'mustard-lace-set',
    pieces: [
      { name: 'Blusa chartreuse', detail: 'Capa y flores', image: 'blouse-chartreuse' },
      { name: 'Bolsa croco', detail: 'Asa estrella', image: 'acc-croc-bag' },
      { name: 'Aretes estrella', detail: 'Dorado satinado', image: 'acc-star-earrings' },
      { name: 'Encaje negro', detail: 'Detalle en mangas', image: 'detail-black-lace' },
    ],
  },
  {
    id: 'zebra',
    name: 'Wild Chic',
    tag: 'Statement · Tarde',
    hero: 'zebra-jumpsuit',
    pieces: [
      { name: 'Top drapeado + falda', detail: 'Flecos al bies', image: 'zebra-fringe-set' },
      { name: 'Capa asimétrica', detail: 'Con pantalón palazzo', image: 'zebra-cape-set' },
      { name: 'Bolsa Bordeaux', detail: 'Piel y candado', image: 'bag-wine' },
      { name: 'Bolsa Classic Cocoa', detail: 'Piel grabada', image: 'bag-cocoa' },
    ],
  },
];

export const HOLIDAY_FEATURES = [
  { title: 'Lentejuela & paillettes', text: 'Faldas, tops y blusas que capturan cada luz de la noche.' },
  { title: 'Cristales y pedrería', text: 'Capas, pantalones y aretes con brillo de principio a fin.' },
  { title: 'Satín y drapeados', text: 'Vestidos y jumpsuits fluidos en oliva, vino y mocha.' },
  { title: 'Asesoría de imagen', text: 'Te ayudamos a armar el outfit completo para tu evento.' },
];

/** Galería tipo Instagram. shape opcional: arch */
export const GALLERY = [
  { image: 'classic-chic', title: 'Classic Chic', caption: 'Holiday edition' },
  { image: 'holiday-ivory-cape', title: 'Ivory Holidays', caption: 'Capa y falda nácar' },
  { image: 'olive-gown-gold', title: 'Olive & Gold', caption: 'Satín con accesorios dorados', shape: 'arch' },
  { image: 'new-arrivals-skirts', title: 'New arrivals', caption: 'Paillettes cobre, noir y oro' },
  { image: 'blouse-ivory', title: 'Ivory Pearl', caption: 'Blusa de lamé bordada' },
  { image: 'midnight-cape', title: 'Midnight Cape', caption: 'Capa con cristales' },
  { image: 'holiday-essentials', title: 'Holiday Essentials', caption: 'Básicos de temporada' },
  { image: 'sequin-halters', title: 'Copper & Noir', caption: 'Halters de lentejuela', shape: 'arch' },
  { image: 'trending-tones', title: 'Trending tones', caption: 'New collection' },
  { image: 'zebra-fringe-set', title: 'Wild Chic', caption: 'Drapeado y flecos' },
  { image: 'bags-new-arrivals', title: 'Timeless elegance', caption: 'Bolsas new arrivals' },
  { image: 'shopping-cart', title: 'Shopping time', caption: 'Abierto los 7 días' },
];

export const TESTIMONIALS = [
  { quote: 'Me gustó mucho la atención de la señorita que me atendió y la ropa está muy bonita.', author: 'Eu Eg' },
  { quote: 'Fui hoy por primera vez a comprar un vestido que ocupaba para una reunión.', author: 'Madeline León Estrada' },
];
