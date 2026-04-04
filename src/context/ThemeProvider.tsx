import { useEffect, useRef, useState, type ReactNode } from 'react';
import { getDefaultThemeForHour, type Theme } from '../lib/themeUtils';
import { ThemeContext, readStoredTheme } from './ThemeContext';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    return readStoredTheme() ?? getDefaultThemeForHour(new Date().getHours());
  });
  const isFirstRender = useRef(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (readStoredTheme() !== theme) {
        localStorage.setItem('theme', theme);
      }
      return;
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
