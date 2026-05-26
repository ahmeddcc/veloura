import { memo } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { CONFIG } from '@/data/config';
import { headerVariants } from '@/utils/animations';
import type { Theme } from '@/types';

interface HeaderProps {
  theme: Theme;
  cartCount: number;
  onCartClick?: () => void;
}

const Header = memo(function Header({ theme, cartCount, onCartClick }: HeaderProps) {
  return (
    <motion.header
      initial={headerVariants.initial}
      animate={headerVariants.animate}
      transition={headerVariants.transition}
      className="sticky top-0 z-50 border border-white/10 bg-black/80 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <h1 className={`text-3xl font-black uppercase tracking-[0.35em] ${theme.primaryTextClass}`}>
          {CONFIG.name}
        </h1>

        <nav className="hidden gap-8 text-sm uppercase tracking-[0.2em] text-white/70 md:flex">
          <a href="#menu" className={`transition-all ${theme.primaryHoverClass}`}>
            Menu
          </a>
          <a href="#featured" className={`transition-all ${theme.primaryHoverClass}`}>
            Featured
          </a>
          <a href="#about" className={`transition-all ${theme.primaryHoverClass}`}>
            About
          </a>
        </nav>

        <button
          onClick={onCartClick}
          className="relative flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 transition-all hover:bg-white/10"
        >
          <ShoppingBag size={18} />
          {cartCount > 0 && (
            <span className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${theme.badgeClass}`}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </motion.header>
  );
});

export default Header;
