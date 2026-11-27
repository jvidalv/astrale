import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { StateProvider } from './src/contexts/global';
import Main from './src/main';

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StateProvider>
          <Main />
        </StateProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
