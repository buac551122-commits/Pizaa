export const BRAND = {
  name: 'PIZZA VIBES',
  displayName: 'Pizza Vibes',
  tagline: 'RELOAD FEELINGS',
  address: '300-A, R-Block, Johar Town, Lahore, Pakistan.',
  phones: [
    { display: '0306-0680808', href: 'tel:+923060680808', label: 'Primary Mobile' },
    { display: '0333-1663666', href: 'tel:+923331663666', label: 'Secondary Mobile' },
  ],
  landline: {
    display: '042-32311440',
    href: 'tel:+924232311440',
    label: 'Landline',
  },
  whatsapp: {
    display: '0306-0680808',
    international: '923060680808',
    baseUrl: 'https://wa.me/923060680808',
    defaultMessage: 'Hello Pizza Vibes! I would like to place an order.',
  },
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=300-A+R-Block+Johar+Town+Lahore+Pakistan',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BRAND.whatsapp.defaultMessage;
  return `${BRAND.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroPizza: '/src/assets/images/hero_signature_pizza_1796449647935.jpg',
  pizzaShowcase: '/src/assets/images/pizza_chicken_fajita_showcase_1796449648102.jpg',
  zingerBurger: '/src/assets/images/gourmet_zinger_burger_1796449649823.jpg',
  loadedFries: '/src/assets/images/crispy_loaded_fries_1796449649379.jpg',
  wingsNuggets: '/src/assets/images/crispy_wings_nuggets_1796449648876.jpg',
  wrapsPlatter: '/src/assets/images/gourmet_wraps_platter_1796449650002.jpg',
} as const;

export interface PizzaSizeOption {
  key: 'small' | 'medium' | 'large' | 'family';
  label: string;
  inches: string;
}

export const PIZZA_SIZES: PizzaSizeOption[] = [
  { key: 'small', label: 'Small', inches: '8"' },
  { key: 'medium', label: 'Medium', inches: '10"' },
  { key: 'large', label: 'Large', inches: '14"' },
  { key: 'family', label: 'Family', inches: '16"' },
];

export interface PizzaItem {
  id: string;
  name: string;
  description: string;
  prices: {
    small: number | null;
    medium: number;
    large: number;
    family: number;
  };
  featured?: boolean;
}

export const PIZZAS: PizzaItem[] = [
  {
    id: 'chicken-fajita',
    name: 'Chicken Fajita',
    description: 'Chicken Fajita, Onions, Capsicum, Black Olives, Cheese, Onion, Green Chilli.',
    prices: { small: 330, medium: 650, large: 990, family: 1250 },
    featured: true,
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    description: 'Marinated Chicken, Tikka Sauce, Black Olives, Onion, Capsicum, Cheese, Tomato.',
    prices: { small: 330, medium: 650, large: 990, family: 1250 },
    featured: true,
  },
  {
    id: 'chicken-supreme',
    name: 'Chicken Supreme',
    description:
      'Marinated Chicken, Cheese, Black Olives, Sweet Corns, Onions, Green Chilli, Mushroom, Capsicum, Sauce.',
    prices: { small: 330, medium: 650, large: 1050, family: 1350 },
    featured: true,
  },
  {
    id: 'chicken-jalapeno',
    name: 'Chicken Jalapeno',
    description:
      'Marinated Chicken, Jalapeno, Black Olives, Onion, Cheese, Mushroom, Topping Sauce.',
    prices: { small: 330, medium: 650, large: 990, family: 1250 },
  },
  {
    id: 'chicken-bbq',
    name: 'Chicken BBQ',
    description: 'Chicken Kabab, BBQ Sauce, Capsicum, Cheese.',
    prices: { small: 330, medium: 650, large: 990, family: 1250 },
  },
  {
    id: 'chicken-pepperoni',
    name: 'Chicken Pepperoni',
    description: 'Chicken, Cheese, Pepperoni, Onion.',
    prices: { small: 330, medium: 650, large: 990, family: 1250 },
  },
  {
    id: 'veggie',
    name: 'Veggie',
    description: 'Cheese, Mushroom, Onions, Capsicum, Black Olives, Topping Sauce.',
    prices: { small: 299, medium: 599, large: 899, family: 1099 },
  },
  {
    id: 'peri-peri',
    name: 'Peri Peri',
    description: 'Marinated Chicken, Cheese, Black Olives, Onions, Capsicum, Peri Peri Sauce.',
    prices: { small: 330, medium: 650, large: 990, family: 1250 },
  },
  {
    id: 'pizza-vibes-special',
    name: 'Pizza Vibes Special',
    description:
      'Marinated Chicken, Cheese, Mushroom, Black Olives, Pepperon Chicken Sauces, Onions, Jalapeno.',
    prices: { small: null, medium: 850, large: 1250, family: 1650 },
    featured: true,
  },
];

export const EXTRA_PIZZA_TOPPINGS = [
  { size: 'Small', inches: '8"', price: 50 },
  { size: 'Medium', inches: '10"', price: 100 },
  { size: 'Large', inches: '14"', price: 150 },
  { size: 'Family', inches: '16"', price: 200 },
] as const;

export interface StandardMenuItem {
  id: string;
  name: string;
  price: number;
}

export const BURGERS: StandardMenuItem[] = [
  { id: 'zinger-burger', name: 'Zinger Burger', price: 250 },
  { id: 'double-zinger-burger', name: 'Double Zinger Burger', price: 450 },
  { id: 'bbq-burger', name: 'BBQ Burger', price: 400 },
  { id: 'patty-burger', name: 'Patty Burger', price: 200 },
  { id: 'grill-burger', name: 'Grill Burger', price: 450 },
  { id: 'chicken-cheese-burger', name: 'Chicken Cheese Burger', price: 400 },
];

export const WRAPS: StandardMenuItem[] = [
  { id: 'tikka-wrap', name: 'Tikka Wrap', price: 270 },
  { id: 'grill-wrap', name: 'Grill Wrap', price: 320 },
  { id: 'zinger-wrap', name: 'Zinger Wrap', price: 300 },
  { id: 'pizza-wrap', name: 'Pizza Wrap', price: 350 },
];

export const CRISP_CORNER: StandardMenuItem[] = [
  { id: 'nuggets-5', name: 'Nuggets (5 Pcs)', price: 150 },
  { id: 'hot-wings-5', name: 'Hot Wings (5 Pcs)', price: 150 },
  { id: 'fried-chicken-1', name: 'Fried Chicken (1 Piece)', price: 130 },
];

export const FRIES: StandardMenuItem[] = [
  { id: 'french-fries-regular', name: 'French Fries (Regular)', price: 150 },
  { id: 'french-fries-large', name: 'French Fries (Large)', price: 250 },
  { id: 'pizza-fries', name: 'Pizza Fries', price: 250 },
  { id: 'loaded-fries', name: 'Loaded Fries', price: 430 },
  { id: 'chicken-fries', name: 'Chicken Fries', price: 170 },
];

export const SAUCES: StandardMenuItem[] = [
  { id: 'garlic-sauce', name: 'Garlic', price: 50 },
  { id: 'bbq-sauce', name: 'BBQ', price: 50 },
  { id: 'jalapeno-sauce', name: 'Jalapeno', price: 50 },
  { id: 'hot-spicy-sauce', name: 'Hot & Spicy', price: 50 },
];

export interface MenuCategoryMeta {
  id: string;
  label: string;
  image?: string;
  imageAlt?: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'pizzas',
    label: 'Pizzas',
    image: IMAGES.pizzaShowcase,
    imageAlt: 'Freshly baked Chicken Fajita and Chicken Tikka pizza on dark slate',
  },
  {
    id: 'burgers',
    label: 'Burgers',
    image: IMAGES.zingerBurger,
    imageAlt: 'Crispy golden Zinger Burger in a toasted sesame brioche bun',
  },
  {
    id: 'wraps',
    label: 'Wraps',
    image: IMAGES.wrapsPlatter,
    imageAlt: 'Sliced grilled chicken wraps with fresh vegetables and melted cheese',
  },
  {
    id: 'crisp-corner',
    label: 'Crisp Corner',
    image: IMAGES.wingsNuggets,
    imageAlt: 'Crispy fried hot chicken wings and nuggets with dipping sauces',
  },
  {
    id: 'fries',
    label: 'Fries',
    image: IMAGES.loadedFries,
    imageAlt: 'Golden loaded fries topped with melted cheese, chicken, and jalapenos',
  },
  {
    id: 'sauces',
    label: 'Sauces',
  },
];
