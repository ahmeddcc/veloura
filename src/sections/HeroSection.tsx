import { memo } from 'react';
import Hero from '@/components/Hero';
import type { Theme } from '@/types';

interface HeroSectionProps {
  theme: Theme;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const HeroSection = memo(function HeroSection(props: HeroSectionProps) {
  return <Hero {...props} />;
});

export default HeroSection;
