import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { getDefaultThemeForHour, type Theme } from '../lib/themeUtils';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredTheme(): Theme | null {
  const stored = localStorage.getItem('theme');
  return stored === 'light' || stored === 'dark' ? stored : null;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    return readStoredTheme() ?? getDefaultThemeForHour(new Date().getHours());
  });
  const isFirstRender = useRef(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (isFirstRender.current) {
      isFirstRender.current = false;
      // Only persist on first render if the stored value doesn't match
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

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
