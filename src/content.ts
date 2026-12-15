/**
 * All copy lives here. SVARNA is a placeholder concept brand for this demo —
 * the pieces, prices and specs are invented.
 */

export const brand = {
  name: 'SVARNA',
  collection: 'The Gopuram',
  tagline: 'Temple jewellery, cast by hand',
};

/** `to` is an in-page hash, or `u:<0-1>` for a point in the pinned film. */
export type Link = {label: string; to: string};

export const nav: Link[] = [
  {label: 'The Gopuram', to: '#film'},
  {label: 'The pieces', to: 'u:0.34'},
  {label: 'The set', to: '#set'},
  {label: 'Our promise', to: '#promise'},
];

/** Film progress at which each piece's card is fully open. */
export const HOLDS = [0.34, 0.565, 0.805];

export const hero = {
  // Headline lines: roman parts render as capitals, italic parts stay lower-case.
  headline: [
    [{t: 'Cast', i: true}, {t: ' in'}],
    [{t: 'temple gold.'}],
    [{t: 'Worn '}, {t: 'with', i: true}, {t: ' grace.'}],
  ],
  line: 'Hand-cast temple jewellery in 22K gold, emeralds and pearls.',
};

export type Product = {
  id: string;
  index: string;
  eyebrow: string;
  name: [string, string];
  material: string;
  description: string;
  image: string;
  specs: [label: string, value: string][];
  price: number;
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const products: Product[] = [
  {
    id: 'mayil-jhumka',
    index: '01',
    eyebrow: 'Temple earrings',
    name: ['Mayil', 'Jhumka'],
    material: '22K gold, emeralds & pearls',
    description:
      'Bell-shaped temple jhumkas, hand-chased in gold and hung with a fringe of emerald beads that sways as you turn.',
    image: media('earrings.webp'),
    specs: [
      ['Gold', '22K, 18.6 g'],
      ['Emeralds', '2 × 1.2 ct'],
      ['Drop', '46 mm'],
    ],
    price: 148000,
  },
  {
    id: 'mandapam-haram',
    index: '02',
    eyebrow: 'Temple necklace',
    name: ['Mandapam', 'Haram'],
    material: '22K gold, emeralds & enamel',
    description:
      'A temple haram: a hand-modelled shrine in gold and enamel, framed in carved scrollwork and hung with emerald beads and ruby drops.',
    image: media('pendant.webp'),
    specs: [
      ['Gold', '22K, 42 g'],
      ['Pendant', 'Temple shrine'],
      ['Length', '45 cm'],
    ],
    price: 392000,
  },
  {
    id: 'kamalam-ring',
    index: '03',
    eyebrow: 'Temple ring',
    name: ['Kamalam', 'Ring'],
    material: '22K gold & emerald lotus',
    description:
      'A lotus in full bloom: eight hand-chased gold petals around a single emerald cabochon, on a half-round band that wears comfortably all day.',
    image: media('ring.webp'),
    specs: [
      ['Gold', '22K, 7.4 g'],
      ['Emerald', '1.8 ct'],
      ['Petals', '8, hand-chased'],
    ],
    price: 86000,
  },
];

export const outro = {
  line1: 'Three pieces.',
  line2: ['One ', 'heirloom.'],
};

export const closing = {
  eyebrow: 'The complete set',
  title: ['Take the whole', 'gopuram'],
  body: 'Earrings, haram and ring, cast from the same gold and set with emeralds from one parcel so they match in lamp-light and daylight. Delivered in one carved case.',
  setNote: 'Set of three',
};

export const promise = {
  eyebrow: 'Our promise',
  title: ['Every gram,', 'accounted for'],
  stone:
    'Temple jewellery is made the way it has been for centuries in South India: gold cast by hand in the lost-wax method, then set with emeralds and pearls by the same family of artisans. We hallmark every piece and match each set from a single melt.',
  items: [
    ['Certified', 'Every piece carries a BIS hallmark and a certificate of gold purity and stone quality.'],
    ['Insured delivery', 'Signature on delivery, fully insured door to door, in every country we ship to.'],
    ['30-day returns', 'Unworn pieces can be returned within 30 days for a full refund. Engraved pieces are final.'],
    ['Ring sizing', 'Free resizing within the first year. Choose your size at checkout or book a fitting.'],
  ] as [string, string][],
};

export const footer = {
  columns: [
    [
      'Shop',
      [
        {label: 'The Gopuram', to: '#film'},
        {label: 'Earrings', to: 'u:0.34'},
        {label: 'Necklaces', to: 'u:0.565'},
        {label: 'Rings', to: 'u:0.805'},
      ],
    ],
    [
      'Atelier',
      [
        {label: 'Our gold', to: '#promise'},
        {label: 'Delivery & returns', to: '#promise'},
        {label: 'Book a viewing', to: '#viewing'},
      ],
    ],
    [
      'House',
      [
        {label: 'The set', to: '#set'},
        {label: 'Contact', to: '#viewing'},
      ],
    ],
  ] as [string, Link[]][],
  concept: 'SVARNA is a concept brand made for a design study. Pieces, prices and imagery are fictional.',
};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(n);
