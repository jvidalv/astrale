import { NavigationContainer } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import React from 'react';
import { AppState } from 'react-native';
import { PaperProvider } from 'react-native-paper';

import { parseStoredSession, SESSION_KEY } from './constants/session';
import themes from './constants/themes';
import { useGlobals } from './contexts/global';
import InitialStackNavigation from './navigation/initial-stack';
import MainStackNavigation from './navigation/main-stack';
import DateUtils from './utils/date';
import Storer from './utils/storer';

SplashScreen.preventAutoHideAsync();

function Main() {
  const [{ session, theme, day }, dispatch] = useGlobals();
  const [isReady, setIsReady] = React.useState(false);
  const currentTheme = themes[theme];

  // Handles the case when the user reopens the app one day later (date has to be updated)
  React.useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState !== 'active') return;
      const nDate = DateUtils.toAmerican(new Date());
      if (nDate !== day) {
        dispatch({ type: 'setDay', day: nDate });
      }
    });
    return () => subscription.remove();
  }, [day, dispatch]);

  // Restore the stored session
  React.useEffect(() => {
    (async () => {
      try {
        const stored = parseStoredSession(await Storer.get(SESSION_KEY));
        if (stored) {
          dispatch({ type: 'setSession', fields: stored });
        }
      } finally {
        setIsReady(true);
      }
    })();
  }, [dispatch]);

  React.useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <PaperProvider theme={currentTheme.paper}>
      <NavigationContainer theme={currentTheme.navigation}>
        {session.basicsDone ? (
          <MainStackNavigation />
        ) : (
          <InitialStackNavigation />
        )}
      </NavigationContainer>
    </PaperProvider>
  );
}

export default Main;
