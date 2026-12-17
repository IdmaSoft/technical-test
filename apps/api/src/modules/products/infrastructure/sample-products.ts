import { type Product } from '../domain/product';

/** Products loaded by the seed and by the memory storage. */
export const SAMPLE_PRODUCTS: readonly Product[] = [
  {
    id: 'woven-bag',
    name: 'Woven Bag',
    description: 'Handmade cotton bag with geometric patterns and a wide shoulder strap.',
    priceInCents: 18_500_000,
    currency: 'COP',
    imageUrl: '/images/woven-bag.svg',
    stock: 8,
  },
  {
    id: 'mountain-coffee',
    name: 'Mountain Coffee',
    description: 'Medium roast whole beans with notes of cacao and panela. 500 g bag.',
    priceInCents: 4_200_000,
    currency: 'COP',
    imageUrl: '/images/mountain-coffee.svg',
    stock: 25,
  },
  {
    id: 'palm-hat',
    name: 'Palm Hat',
    description: 'Light hat woven from natural palm fiber. Keeps its shape when folded.',
    priceInCents: 13_900_000,
    currency: 'COP',
    imageUrl: '/images/palm-hat.svg',
    stock: 5,
  },
  {
    id: 'clay-mug',
    name: 'Clay Mug',
    description: 'Wheel-thrown mug with a matte glaze. Holds 350 ml and keeps drinks warm.',
    priceInCents: 3_800_000,
    currency: 'COP',
    imageUrl: '/images/clay-mug.svg',
    stock: 12,
  },
  {
    id: 'wool-poncho',
    name: 'Wool Poncho',
    description: 'Warm sheep wool poncho for cold mornings. One size fits most adults.',
    priceInCents: 22_900_000,
    currency: 'COP',
    imageUrl: '/images/wool-poncho.svg',
    stock: 3,
  },
  {
    id: 'cotton-hammock',
    name: 'Cotton Hammock',
    description: 'Double hammock in soft cotton with hand-tied fringes. Holds up to 180 kg.',
    priceInCents: 26_500_000,
    currency: 'COP',
    imageUrl: '/images/cotton-hammock.svg',
    stock: 0,
  },
];
