import { memo } from 'react';
import FeaturedSectionComponent from '@/components/FeaturedSection';
import type { Product, Theme } from '@/types';

interface Props {
  theme: Theme;
  products: Product[];
  addedMap: Record<string, boolean>;
  onAddToCart: (product: Product) => void;
  onOpenModal: (product: Product) => void;
}

const FeaturedSection = memo(function FeaturedSection(props: Props) {
  return <FeaturedSectionComponent {...props} />;
});

export default FeaturedSection;
