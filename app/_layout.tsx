import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { initAuth } from '../src/hooks/useAuthStore';
import { logOut } from '../src/services';

export default function RootLayout() {
  useEffect(() => {
    logOut();
    const unsubscribe = initAuth();
    return unsubscribe;
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
