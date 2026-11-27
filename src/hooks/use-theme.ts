import { useTheme } from 'react-native-paper';

import type { AppTheme } from '../constants/themes';
import { useGlobals } from '../contexts/global';

export const useIsDark = (): boolean => {
  const [{ theme }] = useGlobals();
  return theme === 'dark';
};

/**
 * Paper's useTheme typed with the app's MD2 theme
 */
export const useAppTheme = (): AppTheme => useTheme<AppTheme>();
