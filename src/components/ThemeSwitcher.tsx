import { memo, useState } from 'react';
import { Palette } from 'lucide-react';
import type { Theme, ThemeName } from '@/types';

interface ThemeSwitcherProps {
  currentTheme: ThemeName;
  themes: Record<string, Theme>;
  onThemeChange: (theme: ThemeName) => void;
}

const ThemeSwitcher = memo(function ThemeSwitcher({
  currentTheme,
  themes,
  onThemeChange,
}: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-4 z-40 md:bottom-8 md:right-8">
      <div className="relative">
        {isOpen && (
          <div className="absolute bottom-full right-0 mb-2 space-y-2 rounded-2xl border border-white/10 bg-[#0a0a0a] p-3 shadow-xl backdrop-blur-lg">
            {Object.entries(themes).map(([key, theme]) => (
              <button
                key={key}
                onClick={() => {
                  onThemeChange(key as ThemeName);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  currentTheme === key ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
                {theme.label}
              </button>
            ))}
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-lg backdrop-blur-sm transition-all hover:bg-white/10"
        >
          <Palette size={20} className="text-white/70" />
        </button>
      </div>
    </div>
  );
});

export default ThemeSwitcher;
