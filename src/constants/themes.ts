import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import {
  MD2DarkTheme as PaperDarkTheme,
  MD2LightTheme as PaperLightTheme,
  type MD2Theme,
} from 'react-native-paper';

export type ThemeName = 'light' | 'dark';

/**
 * The app keeps the Material Design 2 look it shipped with on Paper v3.
 */
export type AppTheme = MD2Theme;

const ACCENT = '#bc4598';

const paperThemes: Record<ThemeName, AppTheme> = {
  light: {
    ...PaperLightTheme,
    colors: { ...PaperLightTheme.colors, accent: ACCENT },
  },
  dark: {
    ...PaperDarkTheme,
    colors: { ...PaperDarkTheme.colors, accent: ACCENT },
  },
};

const navigationTheme = (
  base: NavigationTheme,
  paper: AppTheme
): NavigationTheme => ({
  ...base,
  colors: {
    ...base.colors,
    primary: paper.colors.primary,
    background: paper.colors.background,
    text: paper.colors.text,
    notification: paper.colors.notification,
  },
});

const themes: Record<
  ThemeName,
  { paper: AppTheme; navigation: NavigationTheme }
> = {
  light: {
    paper: paperThemes.light,
    navigation: navigationTheme(NavigationDefaultTheme, paperThemes.light),
  },
  dark: {
    paper: paperThemes.dark,
    navigation: navigationTheme(NavigationDarkTheme, paperThemes.dark),
  },
};

export default themes;
