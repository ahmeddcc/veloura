import { memo } from 'react';
import type { ReactNode } from 'react';
import type { Theme } from '@/types';

interface MainLayoutProps {
  children: ReactNode;
  theme: Theme;
}

const MainLayout = memo(function MainLayout({ children, theme }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050505] text-white antialiased">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className={`absolute left-0 top-0 h-[220px] w-[220px] rounded-full blur-[60px] ${theme.glowLeft}`} />
        <div className={`absolute bottom-0 right-0 h-[220px] w-[220px] rounded-full blur-[60px] ${theme.glowRight}`} />
      </div>
      {children}
    </div>
  );
});

export default MainLayout;
