import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { BlurView } from 'expo-blur';
import { StatusBar } from 'expo-status-bar';
import type { ComponentProps, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Portal, Text } from 'react-native-paper';

import type { ZodiacSign } from '../constants/zodiac-signs';
import { useCompletedSession, useGlobals } from '../contexts/global';
import { useAppTheme, useIsDark } from '../hooks/use-theme';
import i18n from '../i18n';
import AstrologersScreen from '../screens/main/astrologers.screen';
import AstrologerQuestionScreen from '../screens/main/astrologuers-question.screen';
import CompatibilityScreen from '../screens/main/compatibility.screen';
import DailyScreen from '../screens/main/daily.screen';
import ProfileScreen from '../screens/main/profile.screen';
import ZodiacScreen from '../screens/main/zodiac.screen';
import LearnStackNavigation from './learn-stack';
import type { BottomTabParamList, MainStackParamList } from './types';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

const BarIcon = ({
  color,
  size,
  name,
}: {
  color: string;
  size: number;
  name: IconName;
}) => (
  <MaterialCommunityIcons
    color={color}
    size={size}
    name={name}
    style={{ marginTop: 5 }}
  />
);

const BarLabel = ({
  color,
  children,
}: {
  color: string;
  children: ReactNode;
}) => <Text style={[styles.barLabel, { color }]}>{children}</Text>;

const Stack = createStackNavigator<MainStackParamList>();

const Tab = createBottomTabNavigator<BottomTabParamList>();

const SIGN_ICONS: Record<ZodiacSign, IconName> = {
  Aquarius: 'zodiac-aquarius',
  Aries: 'zodiac-aries',
  Cancer: 'zodiac-cancer',
  Capricorn: 'zodiac-capricorn',
  Gemini: 'zodiac-gemini',
  Leo: 'zodiac-leo',
  Libra: 'zodiac-libra',
  Pisces: 'zodiac-pisces',
  Sagittarius: 'zodiac-sagittarius',
  Scorpio: 'zodiac-scorpio',
  Taurus: 'zodiac-taurus',
  Virgo: 'zodiac-virgo',
};

function BottomBarNavigation() {
  const session = useCompletedSession();
  const isDark = useIsDark();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} animated />
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen
          name="symbol"
          component={DailyScreen}
          options={{
            tabBarIcon: (props) => (
              <BarIcon {...props} name={SIGN_ICONS[session.sign]} />
            ),
            tabBarLabel: ({ color }) => (
              <BarLabel color={color}>{i18n.t(session.sign)}</BarLabel>
            ),
            title: i18n.t(session.sign),
          }}
        />
        <Tab.Screen
          name="Compatibility"
          component={CompatibilityScreen}
          options={{
            tabBarIcon: (props) => <BarIcon {...props} name="account-heart" />,
            tabBarLabel: ({ color }) => (
              <BarLabel color={color}>{i18n.t('Compatibility2')}</BarLabel>
            ),
            title: i18n.t('Compatibility2'),
          }}
        />
        <Tab.Screen
          name="Learn"
          component={LearnStackNavigation}
          options={{
            tabBarIcon: (props) => (
              <BarIcon {...props} name="book-open-page-variant" />
            ),
            tabBarLabel: ({ color }) => (
              <BarLabel color={color}>{i18n.t('Learn')}</BarLabel>
            ),
            title: i18n.t('Learn'),
          }}
        />
        <Tab.Screen
          name="Astrologists"
          component={AstrologersScreen}
          options={{
            tabBarIcon: (props) => (
              <BarIcon {...props} name="theme-light-dark" />
            ),
            tabBarLabel: ({ color }) => (
              <BarLabel color={color}>{i18n.t('Astrologers')}</BarLabel>
            ),
            title: i18n.t('Astrologers'),
          }}
        />
      </Tab.Navigator>
    </>
  );
}

const modalCardStyle = (marginTop: number) => ({
  backgroundColor: 'transparent',
  marginTop,
  borderTopLeftRadius: 30,
  borderTopRightRadius: 30,
});

function MainStackNavigation() {
  const [{ showLoader }] = useGlobals();
  const { colors } = useAppTheme();
  return (
    <>
      <Stack.Navigator
        screenOptions={{ headerShown: false, presentation: 'modal' }}
      >
        <Stack.Screen name="Home" component={BottomBarNavigation} />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ cardStyle: modalCardStyle(50) }}
        />
        <Stack.Screen
          name="Signs"
          component={ZodiacScreen}
          options={{ cardStyle: modalCardStyle(50) }}
        />
        <Stack.Screen
          name="Question"
          component={AstrologerQuestionScreen}
          options={{ cardStyle: modalCardStyle(100) }}
        />
      </Stack.Navigator>
      {showLoader && (
        <Portal>
          <BlurView intensity={70} style={styles.loaderBackdrop}>
            <View
              style={[styles.loaderBox, { backgroundColor: colors.background }]}
            >
              <ActivityIndicator size={50} />
            </View>
          </BlurView>
        </Portal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  barLabel: {
    fontSize: 10,
    lineHeight: 20,
    textAlign: 'center',
  },
  loaderBackdrop: {
    ...StyleSheet.absoluteFill,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  loaderBox: {
    padding: 20,
    borderRadius: 15,
  },
});

export default MainStackNavigation;
