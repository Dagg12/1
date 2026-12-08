export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // Placeholder R000 until real prices
  category: string;
  image: string;
  available: boolean;
  featured: boolean;
}

export function resolveMenuImage(image: string): string {
  const value = (image || '').trim();
  const base = import.meta.env.BASE_URL;
  const basePath = base.replace(/^\/+|\/+$/g, '');
  if (!value) return `${base}images/food/dish-2.png`;

  // Preserve data/blob and external image URLs, but repair old same-site URLs
  // that were saved without this GitHub Pages repository's /1/ base path.
  if (/^(https?:)/i.test(value)) {
    try {
      const url = new URL(value);
      if (typeof window !== 'undefined' && url.origin === window.location.origin &&
          basePath && !url.pathname.replace(/^\/+/, '').startsWith(`${basePath}/`) &&
          url.pathname.startsWith('/images/')) {
        return `${base}${url.pathname.replace(/^\/+/, '')}${url.search}${url.hash}`;
      }
    } catch {
      return value;
    }
    return value;
  }
  if (/^(data:|blob:)/i.test(value)) return value;

  const clean = value.replace(/^\/+/, '').replace(/^public\/+/, '');
  // Keep paths that already include this Vite base path from being prefixed twice.
  if (basePath && (clean === basePath || clean.startsWith(`${basePath}/`))) {
    return `/${clean}`;
  }
  return `${base}${clean}`;
}

export function formatPrice(price: number): string {
  if (price <= 0) return 'Price pending';
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

export const categories = [
  'Seafood Boils',
  'Lobster Platters',
  'Prawn Dishes',
  'Specials',
];

export const menuItems: MenuItem[] = [
  {
    id: 'lobster-1',
    name: 'Lobster Boil Platter for One',
    description: 'Succulent lobster boiled to perfection with corn, potatoes and our signature saucy seasoning. Served with garlic butter.',
    price: 0, // Placeholder
    category: 'Lobster Platters',
    image: `${import.meta.env.BASE_URL}images/food/lobster-for-1.png`,
    available: true,
    featured: true,
  },
  {
    id: 'lobster-2',
    name: 'Large Lobster for Two',
    description: 'Generous lobster portion perfect for sharing, packed with flavour and our irresistible sauce.',
    price: 0,
    category: 'Lobster Platters',
    image: `${import.meta.env.BASE_URL}images/food/lobster-for-2.png`,
    available: true,
    featured: true,
  },
  {
    id: 'seafood-boil',
    name: 'Seafood Boil Platter for One',
    description: 'A hearty mix of prawns, mussels, crab and more in our famous spicy seafood boil. Comfort food at its finest.',
    price: 0,
    category: 'Seafood Boils',
    image: `${import.meta.env.BASE_URL}images/food/seafood-boil-platter.png`,
    available: true,
    featured: true,
  },
  {
    id: 'large-platter',
    name: 'Large Platter for One',
    description: 'Loaded seafood platter with a variety of fresh ocean flavours, perfect for a satisfying meal.',
    price: 0,
    category: 'Seafood Boils',
    image: `${import.meta.env.BASE_URL}images/food/large-platter-1.png`,
    available: true,
    featured: false,
  },
  {
    id: 'prawn-mac',
    name: "Prawn Mac 'n' Cheese",
    description: 'Creamy, cheesy macaroni loaded with juicy prawns. Saucy. Cheesy. Irresistible.',
    price: 0,
    category: 'Prawn Dishes',
    image: `${import.meta.env.BASE_URL}images/food/prawn-mac-n-cheese.png`,
    available: true,
    featured: true,
  },
  {
    id: 'dish-hero',
    name: 'Signature Seafood Special',
    description: 'Our chef special featuring the best of the ocean in a rich, flavourful preparation.',
    price: 0,
    category: 'Specials',
    image: `${import.meta.env.BASE_URL}images/food/dish-hero.png`,
    available: true,
    featured: false,
  },
  {
    id: 'dish-2',
    name: 'Asante Classic Boil',
    description: 'The classic Asante experience – bold flavours, generous portions and our trademark sauce.',
    price: 0,
    category: 'Seafood Boils',
    image: `${import.meta.env.BASE_URL}images/food/dish-2.png`,
    available: true,
    featured: false,
  },
];

export const deliveryAreas = [
  { id: 'vanderbijlpark', name: 'Vanderbijlpark', fee: 0 }, // Placeholder fees
  { id: 'sharpeville', name: 'Sharpeville', fee: 0 },
  { id: 'bedworth-park', name: 'Bedworth Park', fee: 0 },
  { id: 'vereeniging', name: 'Vereeniging', fee: 0 },
  { id: 'bophelong', name: 'Bophelong', fee: 0 },
];

export const businessInfo = {
  name: 'Asante Eatery',
  tagline: 'Saucy. Cheesy. Irresistible.',
  address: 'CE1, Vanderbijlpark, Gauteng, South Africa',
  whatsapp: '068 231 1109',
  whatsappUrl: 'https://wa.me/27682311109',
  instagram: '@asante_eatery',
  instagramUrl: 'https://www.instagram.com/asante_eatery/',
  facebook: 'Asante Eatery',
  timezone: 'Africa/Johannesburg',
  currency: 'ZAR',
};
