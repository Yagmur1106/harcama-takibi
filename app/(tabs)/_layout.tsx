import React from 'react';
import { Pressable } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';

/**
 * Alt sekme (Tabs) navigasyonu: Harcamalar, Ekle ve Ozet/Ayarlar ekranlari.
 */
export default function TabsLayout() {
  const { colors, themeMode, toggleTheme } = useApp();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700' },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        sceneStyle: { backgroundColor: colors.background },
        headerRight: () => (
          <Pressable
            onPress={toggleTheme}
            accessibilityRole="button"
            accessibilityLabel={
              themeMode === 'dark' ? 'Açık temaya geç' : 'Karanlık temaya geç'
            }
            hitSlop={10}
            style={{ marginRight: 16 }}
          >
            <Ionicons
              name={themeMode === 'dark' ? 'sunny-outline' : 'moon-outline'}
              size={22}
              color={colors.text}
            />
          </Pressable>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Harcamalar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="ekle"
        options={{
          title: 'Ekle',
          headerTitle: 'Yeni Harcama',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="ozet"
        options={{
          title: 'Özet',
          headerTitle: 'Özet ve Ayarlar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pie-chart-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
