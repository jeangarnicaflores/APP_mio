import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { NavigationBar } from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import AgeGate from '@/components/AgeGate';
import { GameProvider } from '@/context/GameContext';
import { SoundProvider } from '@/context/SoundContext';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';

export default function RootLayout() {
  useFrameworkReady();
  const [isAdult, setIsAdult] = useState(false);

  return (
    <SoundProvider>
      <GameProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="+not-found" />
        </Stack>
        {!isAdult && (
          <View style={StyleSheet.absoluteFill}>
            <AgeGate onConfirm={() => setIsAdult(true)} />
          </View>
        )}
        <StatusBar style="dark" />
        <NavigationBar hidden />
      </GameProvider>
    </SoundProvider>
  );
}
