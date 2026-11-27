import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme } from '../../hooks/use-theme';

type DefaultViewProps = {
  children: React.ReactNode;
  background?: string;
  barStyle?: 'light' | 'dark';
  keyboardAvoidView?: boolean;
  styleView?: StyleProp<ViewStyle>;
};

function DefaultView({
  children,
  background,
  barStyle = 'light',
  keyboardAvoidView = true,
  styleView,
}: DefaultViewProps) {
  const { colors } = useAppTheme();
  const backgroundColor = background ?? colors.background;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor }}>
      <StatusBar style={barStyle} animated />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        enabled={keyboardAvoidView}
      >
        <View style={[{ flex: 1, backgroundColor }, styleView]}>
          {children}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default DefaultView;
