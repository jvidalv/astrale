import AsyncStorage from '@react-native-async-storage/async-storage';

const Storer = {
  set: async (key: string, content: unknown): Promise<void> => {
    await AsyncStorage.setItem(key, JSON.stringify(content));
  },
  /**
   * Returns the parsed JSON stored under `key`, or null. Callers validate the shape.
   */
  get: async (key: string): Promise<unknown> => {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw === null ? null : JSON.parse(raw);
    } catch {
      return null;
    }
  },
  delete: async (key: string): Promise<void> => {
    await AsyncStorage.removeItem(key);
  },
};

export default Storer;
