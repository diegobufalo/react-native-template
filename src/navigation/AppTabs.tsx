import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeScreen } from '@/screens/HomeScreen'
import { UsersScreen } from '@/features/users'
import { theme } from '@/theme'
import type { AppTabsParamList } from './types'

const Tabs = createBottomTabNavigator<AppTabsParamList>()

export function AppTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Tabs.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
      <Tabs.Screen name="Users" component={UsersScreen} options={{ title: 'Usuários' }} />
    </Tabs.Navigator>
  )
}
