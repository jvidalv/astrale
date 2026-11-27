import React from 'react';
import { Animated, Easing } from 'react-native';

type ShowFromTopProps = {
  children: React.ReactNode;
  duration?: number;
};

/**
 * Fades its children in while sliding them down from the top
 */
function ShowFromTop({ children, duration = 250 }: ShowFromTopProps) {
  const fadeAnim = React.useState(() => new Animated.Value(0))[0];

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      easing: Easing.linear,
      duration,
      useNativeDriver: true,
    }).start();
  }, [duration, fadeAnim]);

  return (
    <Animated.View
      style={{
        flex: 1,
        opacity: fadeAnim,
        transform: [
          {
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [-25, 0],
            }),
          },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}

export default ShowFromTop;
