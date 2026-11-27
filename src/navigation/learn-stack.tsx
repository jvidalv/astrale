import { createStackNavigator } from '@react-navigation/stack';

import i18n from '../i18n';
import LearnScreen from '../screens/main/learn.screen';
import AboutZodiacScreen from '../screens/main/learn/about-zodiac.screen';
import TheElementsScreen from '../screens/main/learn/elements.screen';
import TheSignsScreen from '../screens/main/learn/signs.screen';
import type { LearnStackParamList } from './types';

const Stack = createStackNavigator<LearnStackParamList>();

const lessonHeaderStyle = { backgroundColor: 'transparent' };

function LearnStackNavigation() {
  return (
    <Stack.Navigator
      initialRouteName="LearnHome"
      screenOptions={{ headerMode: 'screen' }}
    >
      <Stack.Screen
        name="LearnHome"
        component={LearnScreen}
        options={{ headerShown: false, title: i18n.t('Learn') }}
      />
      <Stack.Screen
        name="AboutZodiac"
        component={AboutZodiacScreen}
        options={{
          headerTitle: i18n.t('About the Zodiac'),
          headerStyle: lessonHeaderStyle,
        }}
      />
      <Stack.Screen
        name="TheSigns"
        component={TheSignsScreen}
        options={{
          headerTitle: i18n.t('The signs'),
          headerStyle: lessonHeaderStyle,
        }}
      />
      <Stack.Screen
        name="TheElements"
        component={TheElementsScreen}
        options={{
          headerTitle: i18n.t('The elements'),
          headerStyle: lessonHeaderStyle,
        }}
      />
    </Stack.Navigator>
  );
}

export default LearnStackNavigation;
