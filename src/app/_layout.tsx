import { Stack } from 'expo-router';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { SettingsProvider, useColors } from '@/context/settings';

function RootStack() {
  const colors = useColors();

  return (
    <Stack
      screenOptions={{
        headerTransparent: false,
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="recipe/[id]" />
      <Stack.Screen
        name="nouvelle"
        options={{ presentation: 'fullScreenModal', headerShown: false }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <SettingsProvider>
        <RootStack />
      </SettingsProvider>
    </KeyboardProvider>
  );
}
