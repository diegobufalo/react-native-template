// Helpers de renderização com os providers que os componentes esperam.
import type { ReactElement, ReactNode } from 'react'
import { useState } from 'react'
import { render } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'styled-components/native'
import { theme } from '@/theme'

export function renderWithTheme(ui: ReactElement) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

export function createTestQueryClient() {
  return new QueryClient({
    // gcTime Infinity evita timers de garbage collection abertos no Jest
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  })
}

export function QueryWrapper({ children }: { children: ReactNode }) {
  // useState garante o MESMO client entre re-renders — criar um novo a cada
  // render descartaria o cache no meio do teste
  const [client] = useState(createTestQueryClient)
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
