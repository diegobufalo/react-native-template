// Raiz do app: só providers (tema, query client, navegação) e o boot da sessão.
import { useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { QueryClientProvider } from '@tanstack/react-query'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'styled-components/native'
import { queryClient } from '@/lib/query-client'
import { RootNavigator } from '@/navigation/RootNavigator'
import { useAuthStore } from '@/store/auth'
import { theme } from '@/theme'

export default function App() {
  const hydrate = useAuthStore((s) => s.hydrate)

  // Carrega o token do storage seguro antes de qualquer request
  useEffect(() => {
    void hydrate()
  }, [hydrate])

  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>
            <RootNavigator />
            <StatusBar style="auto" />
          </NavigationContainer>
        </QueryClientProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
