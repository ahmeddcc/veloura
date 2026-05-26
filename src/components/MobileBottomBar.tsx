import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, MessageCircle, X } from 'lucide-react';
import { UI_TEXT } from '@/data/config';
import { generateWhatsAppUrl } from '@/utils/whatsapp';
import type { Theme, CartItem } from '@/types';

interface MobileBottomBarProps {
  theme: Theme;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const MobileBottomBar = memo(function MobileBottomBar({
  theme,
  items,
  totalItems,
  totalPrice,
  isExpanded,
  onToggleExpand,
  onRemoveItem,
  onClearCart,
}: MobileBottomBarProps) {
  const whatsappUrl = generateWhatsAppUrl(items);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <AnimatePresence>
        {isExpanded && items.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0a0a0a] backdrop-blur-lg"
          >
            <div className="mx-auto max-w-7xl px-4 py-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-wider text-white/40">
                  {UI_TEXT.cart}
                </span>
                <button
                  onClick={onClearCart}
                  className="text-xs text-white/40 hover:text-white"
                >
                  Clear
                </button>
              </div>
              <div className="max-h-[40vh] space-y-3 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold">{item.product.name}</p>
                        <p className="text-xs text-white/50">
                          {item.quantity} × {item.product.priceFormatted}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="rounded-full p-2 text-white/40 hover:bg-white/10 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-t border-white/10 bg-black/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <button onClick={onToggleExpand} className="flex items-center gap-3">
            <div className="relative">
              <ShoppingBag size={24} className={theme.primaryTextClass} />
              {totalItems > 0 && (
                <span className={`absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${theme.badgeClass}`}>
                  {totalItems}
                </span>
              )}
            </div>
            <div className="text-left">
              <p className="text-xs text-white/50">{UI_TEXT.cart}</p>
              <p className={`font-bold ${theme.primaryTextClass}`}>${totalPrice.toFixed(2)}</p>
            </div>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${theme.primaryButtonClass}`}
          >
            <MessageCircle size={16} />
            {UI_TEXT.orderNow}
          </a>
        </div>
      </div>
    </div>
  );
});

export default MobileBottomBar;
