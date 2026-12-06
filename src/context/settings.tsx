import { createContext, use, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

export const COLORS = {
  light: { background: '#FAF7F2', card: '#FFFFFF', text: '#1F1B16', muted: '#6B645B', accent: '#D9480F' },
  dark: { background: '#16130F', card: '#26211B', text: '#F4EFE8', muted: '#A39A8E', accent: '#FF8A4C' },
};

type SettingsValue = {
  name: string;
  setName: (name: string) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const SettingsContext = createContext<SettingsValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState('Camille');
  const [theme, setTheme] = useState<Theme>('light');

  return (
    <SettingsContext value={{ name, setName, theme, setTheme }}>{children}</SettingsContext>
  );
}

export function useSettings() {
  const value = use(SettingsContext);
  if (!value) throw new Error('useSettings doit être utilisé sous <SettingsProvider>');
  return value;
}

export function useColors() {
  return COLORS[useSettings().theme];
}
