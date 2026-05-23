// src/services/localStorage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

export const setLocalItem = async <T>(key: string, value: T) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const getLocalItem = async <T>(key: string): Promise<T | null> => {
  const data = await AsyncStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const removeLocalItem = async (key: string) => {
  await AsyncStorage.removeItem(key);
};