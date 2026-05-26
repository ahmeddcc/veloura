import { useState, useCallback } from 'react';
import { themes, defaultTheme } from '@/data/themes';
import type { ThemeName } from '@/types';

export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(defaultTheme);

  const theme = themes[currentTheme];

  const setTheme = useCallback((name: ThemeName) => {
    setCurrentTheme(name);
  }, []);

  const toggleTheme = useCallback(() => {
    const keys = Object.keys(themes) as ThemeName[];
    const currentIndex = keys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % keys.length;
    setCurrentTheme(keys[nextIndex]);
  }, [currentTheme]);

  return {
    theme,
    currentTheme,
    setTheme,
    toggleTheme,
    allThemes: themes,
  };
}
