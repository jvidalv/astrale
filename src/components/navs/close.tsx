import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, View } from 'react-native';

import { useAppTheme } from '../../hooks/use-theme';
import PlatformUtils from '../../utils/platform';

/**
 * Close affordance for modal screens: an icon on Android, a grabber bar on iOS
 */
function Close({ position = 'left' }: { position?: 'left' | 'right' }) {
  const navigation = useNavigation();
  const { colors } = useAppTheme();
  const innerPosition = position === 'left' ? { left: 20 } : { right: 20 };
  return PlatformUtils.isAndroid ? (
    <MaterialCommunityIcons
      onPress={() => navigation.goBack()}
      style={[styles.container, innerPosition]}
      name="close"
      color={colors.text}
      size={30}
    />
  ) : (
    <Pressable
      onPress={() => navigation.goBack()}
      hitSlop={{ top: 10, bottom: 20, left: 40, right: 40 }}
      style={styles.iosBarContainer}
      accessibilityRole="button"
      accessibilityLabel="Close"
    >
      <View
        style={[styles.iosBarContent, { backgroundColor: colors.text + '3D' }]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 20,
    opacity: 0.5,
    zIndex: 10,
  },
  iosBarContainer: {
    height: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iosBarContent: {
    height: 5,
    width: 75,
    borderRadius: 25,
    marginTop: 20,
  },
});

export default Close;
