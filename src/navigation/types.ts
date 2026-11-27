import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';

import type { Astrologer } from '../constants/astrologers';

export type InitialStackParamList = {
  Name: undefined;
  BirthDate: undefined;
  Sex: undefined;
  Relationship: undefined;
  Number: undefined;
  Loading: undefined;
};

export type LearnStackParamList = {
  LearnHome: undefined;
  AboutZodiac: undefined;
  TheSigns: undefined;
  TheElements: undefined;
};

export type BottomTabParamList = {
  symbol: undefined;
  Compatibility: undefined;
  Learn: NavigatorScreenParams<LearnStackParamList>;
  Astrologists: undefined;
};

export type MainStackParamList = {
  Home: NavigatorScreenParams<BottomTabParamList>;
  Profile: undefined;
  Signs: undefined;
  Question: { astrologist: Astrologer };
};

export type InitialScreenProps<T extends keyof InitialStackParamList> =
  StackScreenProps<InitialStackParamList, T>;

export type MainScreenProps<T extends keyof MainStackParamList> =
  StackScreenProps<MainStackParamList, T>;

export type TabScreenProps<T extends keyof BottomTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList, T>,
    MainScreenProps<keyof MainStackParamList>
  >;

export type LearnScreenProps<T extends keyof LearnStackParamList> =
  CompositeScreenProps<
    StackScreenProps<LearnStackParamList, T>,
    TabScreenProps<'Learn'>
  >;

declare global {
  namespace ReactNavigation {
    // Only one of the two stacks is mounted at a time, so useNavigation() can target either.
    interface RootParamList extends InitialStackParamList, MainStackParamList {}
  }
}
