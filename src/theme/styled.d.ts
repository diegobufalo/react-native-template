import 'styled-components/native'
import type { AppTheme } from './index'

// Tipa o `theme` recebido via props em todos os styled-components
declare module 'styled-components/native' {
  export interface DefaultTheme extends AppTheme {}
}
