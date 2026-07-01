export type Product = {
  id: string;
  name: string;
  price: number;
  badge?: string;
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    id: 'combo-2',
    name: 'Combo Pack of 2',
    price: 499,
    badge: 'Best Seller',
    image: '/assets/combo-pack-2.jpg',
    alt: 'Two premium Snacks Yoo snack pouches with golden snacks in front',
  },
  {
    id: 'combo-3',
    name: 'Combo Pack of 3',
    price: 699,
    image: '/assets/combo-pack-3.jpg',
    alt: 'Three premium Indian snack packs arranged on a counter',
  },
  {
    id: 'family-box',
    name: 'Family Snack Box',
    price: 999,
    badge: 'Popular',
    image: '/assets/family-snack-box.jpg',
    alt: 'Open family snack box filled with traditional Indian snacks',
  },
  {
    id: 'festival-pack',
    name: 'Festival Pack',
    price: 1249,
    image: '/assets/festival-pack.jpg',
    alt: 'Festival snack assortment arranged on deep red styling',
  },
];

export const reviews = [
  {
    name: 'Ananya R.',
    time: '2 days ago',
    text: 'The Murukku is incredibly fresh and has that perfect homemade crunch. Delivery was surprisingly fast!',
  },
  {
    name: 'Vikram S.',
    time: '1 week ago',
    text: 'Best combo pack for tea time. The Ribbon Pakoda is light and not oily at all. Highly recommend!',
  },
  {
    name: 'Priya K.',
    time: '2 weeks ago',
    text: 'Authentic taste that reminds me of home. The packaging kept everything perfectly crispy during transit.',
  },
];
