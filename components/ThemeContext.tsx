import React, { createContext, useContext, useState } from 'react';

export const THEMES = {
  light: {
    bg:         '#f4f8fb',
    card:       '#ffffff',
    accent:     '#3aa8c8',
    text:       '#1a1a2e',
    sub:        'rgba(0,0,0,0.5)',
    muted:      'rgba(0,0,0,0.35)',
    border:     'rgba(0,0,0,0.08)',
    avatarBg:   '#a8d8ea',
    avatarText: '#2a6b7c',
    btnGhost:   'rgba(0,0,0,0.05)',
    navBg:      'rgba(244,248,251,0.97)',
  },
  dark: {
    bg:         '#13131a',
    card:       '#1e1e28',
    accent:     '#7ec8e3',
    text:       '#ffffff',
    sub:        'rgba(255,255,255,0.6)',
    muted:      'rgba(255,255,255,0.4)',
    border:     'rgba(255,255,255,0.08)',
    avatarBg:   '#a8d8ea',
    avatarText: '#2a6b7c',
    btnGhost:   'rgba(255,255,255,0.07)',
    navBg:      'rgba(19,19,26,0.97)',
  },
};

export type ThemeMode = 'light' | 'dark';
export type Theme = typeof THEMES.light;

interface ThemeContextType {
  mode: ThemeMode;
  C: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'light',
  C: THEMES.light,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const toggleTheme = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ mode, C: THEMES[mode], toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}