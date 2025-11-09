import { AuthProvider } from '@/context/auth-context'
import { useColorScheme } from '@/hooks/use-color-scheme'
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'

import 'react-native-reanimated'
import '../global.css'

export const unstable_settings = {
  initialRouteName: '(auth)/login',
}

export default function RootLayout() {
  const colorScheme = useColorScheme()

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }}>
          {/* Auth */}
          <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />

          {/* Roles */}
          <Stack.Screen name="(paciente)" options={{ headerShown: false }} />
          <Stack.Screen name="(medico)" options={{ headerShown: false }} />
          <Stack.Screen name="(administrador)" options={{ headerShown: false }} />
        </Stack>
      </AuthProvider>

      <StatusBar style="auto" />
    </ThemeProvider>
  )
}