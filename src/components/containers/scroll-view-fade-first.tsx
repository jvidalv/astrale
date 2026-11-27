import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

type ScrollViewFadeFirstProps = {
  children: React.ReactNode;
  /** Sticky element that fades out while scrolling */
  element: React.ReactElement;
  height: number;
  style?: StyleProp<ViewStyle>;
};

function ScrollViewFadeFirst({
  children,
  element,
  height,
  style,
}: ScrollViewFadeFirstProps) {
  const [opacity, setOpacity] = React.useState(1);
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const controlledOffset = offsetY < 0 ? 0 : offsetY;
    const smallerHeight = controlledOffset ? height * 0.7 : height;
    const calcOpacity =
      (((smallerHeight - (controlledOffset + 30)) * smallerHeight) / 100) *
      0.01;

    setOpacity(calcOpacity < 0.03 ? 0 : calcOpacity);
  };

  return (
    <ScrollView
      style={style}
      stickyHeaderIndices={[0]}
      scrollEventThrottle={16}
      onScroll={handleScroll}
    >
      <View style={{ opacity }}>
        <View style={[StyleSheet.absoluteFill, { height, zIndex: 10 }]}>
          {element}
        </View>
        <View style={{ height }} />
      </View>
      {children}
    </ScrollView>
  );
}

export default ScrollViewFadeFirst;
