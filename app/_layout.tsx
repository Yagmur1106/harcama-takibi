import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from '@/context/AppContext';

function RootNavigator() {
  const { colors, themeMode } = useApp();

  return (
    <>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="harcama/[id]"
          options={{
            title: 'Harcama Detayı',
            headerBackTitle: 'Geri',
          }}
        />
      </Stack>
    </>
  );
}

/**
 * Uygulamanin kok duzeni: tum ekranlar AppProvider icinde calisir.
 */
export default function RootLayout() {
  return (
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  );
}
