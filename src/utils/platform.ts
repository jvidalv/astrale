import { Platform } from 'react-native';

const PlatformUtils = {
  isIos: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
} as const;

export default PlatformUtils;
