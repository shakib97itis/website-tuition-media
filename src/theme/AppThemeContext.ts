import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from 'react';

export type ThemeMode = 'light' | 'dark';

export type AppThemeContextValue = {
  mode: ThemeMode;
  isDark: boolean;
  setMode: Dispatch<SetStateAction<ThemeMode>>;
  toggleTheme: () => void;
};

export const AppThemeContext = createContext<AppThemeContextValue | undefined>(
  undefined,
);

export function useAppTheme(): AppThemeContextValue {
  const context = useContext(AppThemeContext);

  if (!context) {
    throw new Error('useAppTheme must be used inside AppThemeProvider');
  }

  return context;
}
