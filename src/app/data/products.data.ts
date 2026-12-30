// ─── Types
export interface Product {
  name: string;
  category: string;
  text: string;
  tag?: string;
  image: string;
  link: string;
  state?: Record<string, unknown>;
}

// ─── Images (replace with your own product photos)
const img = (id: string) => `assets/images/collections/choco.jpg`;
const BOX = img('1511381939415-e44015466834');
const TRUFFLE = img('1549007994-cb92caebd54b');
const BAR = img('choco');
const GIFT = img('1582176604856-e824b4736522');

// ─── Signature Box options
export const FLAVOURS = [
  { name: 'Dark Chocolate', about: 'Deep, rich cocoa', color: '#3b2016' },
  { name: 'Milk Chocolate', about: 'Smooth and creamy', color: '#8a5a36' },
  { name: 'White Chocolate', about: 'Sweet and buttery', color: '#f1e2c2' },
  { name: 'Hazelnut', about: 'Nutty and mellow', color: '#a8713f' },
  { name: 'Caramel', about: 'Golden and buttery-sweet', color: '#c98a2e' },
  { name: 'Raspberry', about: 'Fruity with a tart edge', color: '#a83250' },
];

export const BOX_SHAPES = [
  { name: 'Heart', path: 'M50 88 C10 62 4 40 14 24 C24 8 44 12 50 28 C56 12 76 8 86 24 C96 40 90 62 50 88Z' },
  { name: 'Round', path: 'M50 8 A42 42 0 1 1 49.9 8Z' },
  { name: 'Square', path: 'M20 10 H80 Q90 10 90 20 V80 Q90 90 80 90 H20 Q10 90 10 80 V20 Q10 10 20 10Z' },
  { name: 'Diamond', path: 'M50 5 L93 50 L50 95 L7 50Z' },
  { name: 'Dome', path: 'M8 74 C8 14 92 14 92 74 Q92 82 84 82 H16 Q8 82 8 74Z' },
];

// ─── Bar options (confirm with the business)
const DARK = { name: 'Dark', color: '#3b2016' };
const MILK = { name: 'Milk', color: '#8a5a36' };
const WHITE = { name: 'White', color: '#efdfbb' };
const ALL_BASES = [DARK, MILK, WHITE];

const PLAIN = { name: 'Plain', color: 'transparent' };
const PISTACHIO = { name: 'Pistachio', color: '#9bb04a' };
const HAZELNUT = { name: 'Hazelnut', color: '#c08a4e' };
const ALMOND = { name: 'Almond', color: '#d9a86c' };
const CASHEW = { name: 'Cashew', color: '#e8cf9a' };
const RAISIN = { name: 'Raisin', color: '#6b2d45' };
const CARAMEL = { name: 'Caramel', color: '#e0a030' };
const RASPBERRY = { name: 'Raspberry', color: '#c0325a' };

export const BAR_SHAPES = [
  { name: 'Classic slab', cols: 3, rows: 5 },
  { name: 'Square', cols: 4, rows: 4 },
  { name: 'Slim stick', cols: 1, rows: 6 },
];

const PLAIN_BAR_FILLINGS = [PLAIN, HAZELNUT, ALMOND, CARAMEL, RASPBERRY];

export const BAR_TYPES = [
  { name: 'Kunafa Bar', about: 'Crispy kunafa in a generous filled centre.', tag: 'For the connoisseur', image: BAR,
    bases: ALL_BASES, fillings: [PISTACHIO, HAZELNUT, CARAMEL] },
  { name: 'Dry Fruit Chocolate Bar', about: 'Loaded with nuts and dried fruit.', image: TRUFFLE,
    bases: ALL_BASES, fillings: [ALMOND, CASHEW, RAISIN, PISTACHIO] },
  { name: 'Dark Choco Bar', about: 'Rich and intense cocoa.', image: BOX, bases: [DARK], fillings: PLAIN_BAR_FILLINGS },
  { name: 'Milk Chocolate Bar', about: 'Silky, smooth and creamy.', image: GIFT, bases: [MILK], fillings: PLAIN_BAR_FILLINGS },
  { name: 'White Chocolate Bar', about: 'Sweet and buttery.', image: TRUFFLE, bases: [WHITE], fillings: PLAIN_BAR_FILLINGS },
  { name: 'Customised Bar', about: 'Choose everything your way.', tag: 'Made personal', image: GIFT,
    bases: ALL_BASES, fillings: [PLAIN, PISTACHIO, HAZELNUT, ALMOND, CASHEW, RAISIN, CARAMEL, RASPBERRY] },
];

// ─── Catalogue
export const BOX_SIZES = [4, 6, 9, 12];

export const PRODUCTS: Product[] = [
  ...BOX_SIZES.map(piece => ({
    name: `Signature Box · ${piece} pieces`,
    category: 'Signature Boxes',
    text: `Choose from ${FLAVOURS.length} flavours and ${BOX_SHAPES.length} shapes.`,
    tag: piece === 6 ? 'Bestseller' : undefined,
    image: BOX,
    link: '/signature-box',
    state: { piece },
  })),
  ...BAR_TYPES.map(bar => ({
    name: bar.name,
    category: 'Bars',
    text: bar.about,
    tag: bar.tag,
    image: bar.image,
    link: '/chocolate-bars',
    state: { type: bar.name },
  })),
];
