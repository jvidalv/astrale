import { createStackNavigator } from '@react-navigation/stack';

import BirthDateScreen from '../screens/initials/birth-date.screen';
import LoadingScreen from '../screens/initials/loading.screen';
import NameScreen from '../screens/initials/name.screen';
import NumberScreen from '../screens/initials/number.screen';
import RelationshipScreen from '../screens/initials/relationship.screen';
import SexScreen from '../screens/initials/sex.screen';
import type { InitialStackParamList } from './types';

const Stack = createStackNavigator<InitialStackParamList>();

function InitialStackNavigation() {
  return (
    <Stack.Navigator
      initialRouteName="Name"
      screenOptions={{ headerMode: 'screen', headerShown: false }}
    >
      <Stack.Screen name="Name" component={NameScreen} />
      <Stack.Screen name="BirthDate" component={BirthDateScreen} />
      <Stack.Screen name="Sex" component={SexScreen} />
      <Stack.Screen name="Relationship" component={RelationshipScreen} />
      <Stack.Screen name="Number" component={NumberScreen} />
      <Stack.Screen name="Loading" component={LoadingScreen} />
    </Stack.Navigator>
  );
}

export default InitialStackNavigation;
