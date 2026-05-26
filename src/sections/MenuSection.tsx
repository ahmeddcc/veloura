import { memo } from 'react';
import MenuGrid from '@/components/MenuGrid';
import type { Theme } from '@/types';

interface Props {
  theme: Theme;
}

const MenuSection = memo(function MenuSection({ theme }: Props) {
  return <MenuGrid theme={theme} />;
});

export default MenuSection;
