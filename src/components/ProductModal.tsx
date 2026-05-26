import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, MessageCircle, Star, Check } from 'lucide-react';
import { UI_TEXT } from '@/data/config';
import { modalBackdropVariants, modalContentVariants } from '@/utils/animations';
import { generateSingleItemWhatsAppUrl } from '@/utils/whatsapp';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import type { Product, Theme } from '@/types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
  isAdded: boolean;
  onAddToCart: (product: Product) => void;
}

const ProductModal = memo(function ProductModal({
  product,
  isOpen,
  onClose,
  theme,
  isAdded,
  onAddToCart,
}: ProductModalProps) {
  useBodyScrollLock(isOpen);

  if (!product) return null;

  const whatsappUrl = generateSingleItemWhatsAppUrl(product.name, product.priceFormatted);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={modalBackdropVariants.initial}
          animate={modalBackdropVariants.animate}
          exit={modalBackdropVariants.exit}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={modalContentVariants.initial}
            animate={modalContentVariants.animate}
            exit={modalContentVariants.exit}
            transition={modalContentVariants.transition}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[36px] border border-white/10 bg-[#0a0a0a] shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white/70 backdrop-blur-sm transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="relative h-[300px] sm:h-[400px]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
              <div className={`absolute left-6 top-6 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] ${theme.badgeClass}`}>
                {product.badge}
              </div>
            </div>

            <div className="p-8 pt-0">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-black sm:text-4xl">{product.name}</h2>
                  <div className="mt-2 flex items-center gap-2 text-sm text-white/50">
                    <Star size={14} className={`fill-current ${theme.primaryTextClass}`} />
                    <span>{product.rating} Rating</span>
                    <span className="mx-2">•</span>
                    <span>{product.category}</span>
                  </div>
                </div>
                <span className={`text-2xl font-bold ${theme.primaryTextClass}`}>{product.priceFormatted}</span>
              </div>

              <div className="mb-6">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-white/40">
                  {UI_TEXT.description}
                </h3>
                <p className="leading-relaxed text-white/70">{product.fullDescription}</p>
              </div>

              <div className="mb-8">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-white/40">
                  {UI_TEXT.ingredients}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/60"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onAddToCart(product)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-4 font-bold transition-all duration-200 active:scale-[0.98] ${
                    isAdded ? 'bg-green-500 text-black' : theme.primaryButtonClass
                  }`}
                >
                  {isAdded ? <Check size={20} /> : <ShoppingBag size={20} />}
                  {isAdded ? 'Added to Cart' : 'Add to Cart'}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 font-bold transition-all hover:bg-white/10"
                >
                  <MessageCircle size={20} />
                  {UI_TEXT.orderViaWhatsApp}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default ProductModal;
