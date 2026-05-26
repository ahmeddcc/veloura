import { memo } from 'react';
import { motion } from 'framer-motion';
import { categoryTabs } from '@/data/categories';
import { fadeUpVariants } from '@/utils/animations';
import type { Theme } from '@/types';

interface CategoryTabsProps {
  theme: Theme;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryTabs = memo(function CategoryTabs({ theme, activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <motion.div {...fadeUpVariants} className="mx-auto max-w-7xl px-6 pb-16">
      <div className="flex flex-wrap items-center gap-4">
        {categoryTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onCategoryChange(tab)}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${
              activeCategory === tab
                ? `${theme.primaryBgClass} text-black`
                : `border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 ${theme.hoverBorderClass}`
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </motion.div>
  );
});

export default CategoryTabs;
