import { memo } from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariants } from '@/utils/animations';
import { categoryIconMap } from '@/utils/icons';
import { categories } from '@/data/categories';
import type { Theme } from '@/types';

interface MenuGridProps {
  theme: Theme;
}

const MenuGrid = memo(function MenuGrid({ theme }: MenuGridProps) {
  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 pb-24">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = categoryIconMap[category.id];
          return (
            <motion.div
              key={category.id}
              {...fadeUpVariants}
              transition={{ ...fadeUpVariants.transition, delay: index * 0.08 }}
              className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
            >
              <div className="mb-8 flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${theme.iconBgClass} ${theme.primaryTextClass}`}>
                  {Icon && <Icon size={22} />}
                </div>
                <h3 className="text-3xl font-black">{category.title}</h3>
              </div>
              <div className="space-y-5">
                {category.items.map((menuItem, itemIndex) => (
                  <div key={itemIndex} className="border-b border-white/10 pb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-white/80">{menuItem}</span>
                      <span className={theme.primaryTextClass}>→</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
});

export default MenuGrid;
