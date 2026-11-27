import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  StyleSheet,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useAppTheme } from '../../hooks/use-theme';

type MainNavProps = {
  style?: StyleProp<ViewStyle>;
  rightButton?: React.ReactNode;
};

function MainNav({
  style,
  rightButton = <View style={{ width: 1 }} />,
}: MainNavProps) {
  const navigation = useNavigation();
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        styles.container,
        { width: width - 30 },
        style,
      ]}
    >
      <View style={styles.content}>
        <MaterialCommunityIcons
          onPress={() => navigation.navigate('Profile')}
          name="account-circle-outline"
          color={colors.text}
          size={30}
          style={{ opacity: 0.5 }}
        />
        {rightButton}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 10,
    height: 50,
    marginHorizontal: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default MainNav;
