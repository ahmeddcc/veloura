import { memo } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Check } from 'lucide-react';
import { fadeUpVariants } from '@/utils/animations';
import type { Product, Theme } from '@/types';

interface ProductCardProps {
  product: Product;
  theme: Theme;
  index: number;
  isAdded: boolean;
  onAddToCart: (product: Product) => void;
  onOpenModal: (product: Product) => void;
}

const ProductCard = memo(function ProductCard({
  product,
  theme,
  index,
  isAdded,
  onAddToCart,
  onOpenModal,
}: ProductCardProps) {
  return (
    <motion.div
      {...fadeUpVariants}
      transition={{ ...fadeUpVariants.transition, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className={`group overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.07] ${theme.cardHoverBorderClass}`}
      onClick={() => onOpenModal(product)}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className={`absolute left-5 top-5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] ${theme.badgeClass}`}>
          {product.badge}
        </div>
      </div>

      <div className="p-7">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-black">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-white/60">{product.desc}</p>
          </div>
          <span className={`text-lg font-bold ${theme.primaryTextClass}`}>{product.priceFormatted}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-white/50">
            <Star size={14} className={`fill-current ${theme.primaryTextClass}`} />
            {product.rating} Rating
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] ${
              isAdded ? 'bg-green-500 text-black' : `${theme.primaryBgClass} text-black`
            }`}
          >
            {isAdded ? <Check size={16} /> : <ShoppingBag size={16} />}
            {isAdded ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </motion.div>
  );
});

export default ProductCard;
