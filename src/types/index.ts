export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  priceFormatted: string;
  image: string;
  badge: string;
  desc: string;
  fullDescription: string;
  rating: number;
  ingredients: string[];
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  title: string;
  items: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Theme {
  name: string;
  label: string;
  primaryColor: string;
  primaryTextClass: string;
  primaryHoverClass: string;
  primaryBgClass: string;
  primaryButtonClass: string;
  glowClass: string;
  glowLightClass: string;
  glowLeft: string;
  glowRight: string;
  borderClass: string;
  hoverBorderClass: string;
  cardHoverBorderClass: string;
  badgeClass: string;
  iconBgClass: string;
}

export type ThemeName = 'luxury-gold' | 'dark-coffee' | 'modern-minimal';
