import React from 'react';
import { Animated, Easing, type StyleProp, type ViewStyle } from 'react-native';

type RotationProps = {
  children: React.ReactNode;
  rotate?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Slowly spins its children while `rotate` is true
 */
function Rotation({ children, rotate = false, style }: RotationProps) {
  const spinAnim = React.useState(() => new Animated.Value(0))[0];

  React.useEffect(() => {
    Animated.timing(spinAnim, {
      toValue: rotate ? 1 : 0,
      easing: Easing.linear,
      duration: 250000,
      useNativeDriver: true,
    }).start();
  }, [rotate, spinAnim]);

  const spinInterpolate = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '10000deg'],
  });

  return (
    <Animated.View
      style={[style, { transform: [{ rotate: spinInterpolate }] }]}
    >
      {children}
    </Animated.View>
  );
}

export default Rotation;
