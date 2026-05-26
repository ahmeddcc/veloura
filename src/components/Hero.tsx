import { memo } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { CONFIG, UI_TEXT } from '@/data/config';
import { fadeUpVariants } from '@/utils/animations';
import type { Theme } from '@/types';

interface HeroProps {
  theme: Theme;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const Hero = memo(function Hero({ theme, searchQuery, onSearchChange }: HeroProps) {
  return (
    <section className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-24 pt-40">
      <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <motion.div {...fadeUpVariants}>
          <span className={`mb-8 inline-flex rounded-full border px-5 py-3 text-xs uppercase tracking-[0.4em] ${theme.borderClass} ${theme.primaryTextClass} ${theme.glowLightClass}`}>
            Premium Digital Menu
          </span>

          <h2 className="mb-8 text-4xl font-black leading-[0.9] sm:text-5xl md:text-7xl xl:text-8xl">
            Futuristic
            <span className={`block font-serif italic ${theme.primaryTextClass}`}>
              Café Experience
            </span>
          </h2>

          <p className="mb-10 max-w-xl text-lg leading-8 text-white/60">
            {CONFIG.heroDescription}
          </p>

          <div className="mb-10 flex flex-wrap gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 md:max-w-md">
            <Search className="mt-1 text-white/40" size={18} />
            <input
              type="text"
              placeholder={UI_TEXT.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/30"
            />
          </div>

          <div className="flex flex-wrap gap-5">
            <a
              href="#menu"
              className={`rounded-2xl px-8 py-4 font-bold transition-all duration-200 active:scale-[0.98] ${theme.primaryButtonClass}`}
            >
              {UI_TEXT.explore}
            </a>
            <a
              href="#featured"
              className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 transition-all duration-300 hover:bg-white/10"
            >
              {UI_TEXT.specials}
            </a>
          </div>
        </motion.div>

        <motion.div {...fadeUpVariants} className="relative">
          <div className={`absolute -inset-10 rounded-full blur-[50px] ${theme.glowClass}`} />
          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&fm=webp&auto=format&fit=crop"
              alt="Premium coffee experience"
              loading="lazy"
              className="h-[420px] w-full rounded-[30px] object-cover transition-transform duration-500 hover:scale-[1.02] sm:h-[520px] lg:h-[700px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default Hero;
