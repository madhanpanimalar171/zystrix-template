import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

// NOTE: the visible light/dark toggle was removed from Navbar (2026-07) because
// most components use hardcoded neutral Tailwind classes (text-white, text-slate-400,
// bg-black, etc.) that don't respond to the .light class below, so the toggle produced
// a broken half-themed result. This provider is left in place, dormant (theme always
// stays 'dark'), so the toggle can be reintroduced later behind a proper per-component
// audit rather than being rebuilt from scratch. See index.css `.light` for the token
// overrides that are already correct and ready to use once components are converted.
type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme') as Theme;
      return stored || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
