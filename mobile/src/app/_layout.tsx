import '../styles/global.css';
import '../styles/glass-input.css';

import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { NavigationBar } from 'expo-navigation-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { AuthProvider } from '../contexts/auth-context';

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const hideNavigationBar = () => {
      NavigationBar.setHidden(true);
    };

    hideNavigationBar();

    const subscription = AppState.addEventListener(
      'change',
      (state) => {
        if (state === 'active') {
          hideNavigationBar();
        }
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="dark" />

        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />

        <Toast />
      </AuthProvider>
    </SafeAreaProvider>
  );
}