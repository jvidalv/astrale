import type { StyleProp, ViewStyle } from 'react-native';
import type { NumberProp } from 'react-native-svg';

export type SvgProps = {
  height?: NumberProp;
  width?: NumberProp;
  style?: StyleProp<ViewStyle>;
};

export type ColoredSvgProps = SvgProps & {
  color?: string;
};

export type ConstellationSvgProps = ColoredSvgProps & {
  dotColor?: string;
};
