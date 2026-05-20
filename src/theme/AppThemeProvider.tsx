import {useEffect, useMemo, useState, type ReactNode} from 'react';
import {ConfigProvider, theme as antdTheme, type ThemeConfig} from 'antd';
import {AppThemeContext, type ThemeMode} from './AppThemeContext';

type AppThemeProviderProps = {
  children: ReactNode;
};

const LIGHT_PRIMARY = '#6D8C85';
const DARK_PRIMARY = '#8FAEA7';

export default function AppThemeProvider({children}: AppThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem('themeMode');

    return savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : 'light';
  });

  const isDark = mode === 'dark';

  const toggleTheme = () => {
    setMode((currentMode) => (currentMode === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    localStorage.setItem('themeMode', mode);
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const themeConfig = useMemo<ThemeConfig>(
    () => ({
      algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,

      token: {
        colorPrimary: isDark ? DARK_PRIMARY : LIGHT_PRIMARY,
        borderRadius: 4,
        fontFamily: 'Manrope',

        colorTextBase: isDark ? '#E8ECEA' : '#4B4B4B',
        colorBgBase: isDark ? '#0B0F0E' : '#FFFFFF',
        colorBorder: isDark ? '#2B3633' : '#E6E6E6',
      },

      components: {
        Layout: {
          headerBg: isDark ? '#111716' : '#FFFFFF',
          headerColor: isDark ? '#E8ECEA' : '#4B4B4B',

          bodyBg: isDark ? '#0B0F0E' : '#F7F8F7',
          siderBg: isDark ? '#111716' : '#FFFFFF',

          triggerBg: isDark ? '#18201E' : '#FFFFFF',
          triggerColor: isDark ? '#E8ECEA' : '#4B4B4B',
        },

        Menu: {
          itemBg: isDark ? '#111716' : '#FFFFFF',

          itemColor: isDark ? '#D8DEDC' : '#4B4B4B',

          itemHoverBg: isDark ? '#25312E' : LIGHT_PRIMARY,
          itemHoverColor: isDark ? '#FFFFFF' : '#57a75c',

          itemSelectedBg: isDark ? DARK_PRIMARY : LIGHT_PRIMARY,
          itemSelectedColor: isDark ? '#0B0F0E' : '#FFFFFF',

          itemActiveBg: isDark ? '#25312E' : LIGHT_PRIMARY,

          horizontalItemSelectedColor: isDark ? DARK_PRIMARY : LIGHT_PRIMARY,
          horizontalItemHoverColor: isDark ? DARK_PRIMARY : LIGHT_PRIMARY,
        },
      },
    }),
    [isDark],
  );

  return (
    <AppThemeContext.Provider
      value={{
        mode,
        isDark,
        setMode,
        toggleTheme,
      }}
    >
      <ConfigProvider theme={themeConfig}>{children}</ConfigProvider>
    </AppThemeContext.Provider>
  );
}
