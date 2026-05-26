import { memo } from 'react';
import { Flame } from 'lucide-react';
import { UI_TEXT } from '@/data/config';
import ProductCard from './ProductCard';
import type { Product, Theme } from '@/types';

interface FeaturedSectionProps {
  theme: Theme;
  products: Product[];
  addedMap: Record<string, boolean>;
  onAddToCart: (product: Product) => void;
  onOpenModal: (product: Product) => void;
}

const FeaturedSection = memo(function FeaturedSection({
  theme,
  products,
  addedMap,
  onAddToCart,
  onOpenModal,
}: FeaturedSectionProps) {
  return (
    <section id="featured" className="mx-auto max-w-7xl px-6 pb-20">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <span className={`text-sm uppercase tracking-[0.35em] ${theme.primaryTextClass}`}>
            {UI_TEXT.featured}
          </span>
          <h2 className="mt-4 text-4xl font-black md:text-5xl">{UI_TEXT.popularPicks}</h2>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 md:flex">
          <Flame size={16} className={theme.primaryTextClass} />
          {UI_TEXT.trending}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.length === 0 ? (
          <div className="col-span-full rounded-[32px] border border-white/10 bg-white/5 p-10 text-center">
            <h3 className="text-2xl font-bold text-white">{UI_TEXT.noItems}</h3>
            <p className="mt-3 text-white/50">{UI_TEXT.tryAnother}</p>
          </div>
        ) : (
          products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              theme={theme}
              index={index}
              isAdded={!!addedMap[product.id]}
              onAddToCart={onAddToCart}
              onOpenModal={onOpenModal}
            />
          ))
        )}
      </div>
    </section>
  );
});

export default FeaturedSection;
