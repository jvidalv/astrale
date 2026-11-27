import {
  Image,
  StyleSheet,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useIsDark } from '../../hooks/use-theme';

const starsBackground = require('./images/stars-background.gif');

function SpaceSky({ style }: { style?: StyleProp<ViewStyle> }) {
  const isDark = useIsDark();
  const { width } = useWindowDimensions();
  return (
    <View style={[styles.container, { opacity: isDark ? 0.8 : 0.3 }, style]}>
      <Image
        style={{ height: 250, opacity: 0.3, width }}
        resizeMethod="auto"
        source={starsBackground}
      />
      <Image
        style={{ height: 250, opacity: 0.2, marginTop: -50, width }}
        source={starsBackground}
      />
      <Image
        style={{ height: 250, opacity: 0.1, marginTop: -50, width }}
        source={starsBackground}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: -60,
    left: 0,
    right: 0,
  },
});

export default SpaceSky;
