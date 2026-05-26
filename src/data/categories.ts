import type { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'coffee',
    title: 'Coffee',
    items: ['Veloura Latte', 'Spanish Cortado', 'Cold Brew Noir', 'Ethiopian Pour Over', 'Caramel Macchiato'],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    items: ['Lotus Cheesecake', 'Tiramisu', 'Chocolate Éclair', 'Berry Tart'],
  },
  {
    id: 'mocktails',
    title: 'Mocktails',
    items: ['Berry Mojito', 'Mint Mojito', 'Citrus Velvet', 'Tropical Sunset'],
  },
];

export const categoryTabs = ['All Menu', 'Coffee', 'Desserts', 'Mocktails'];
