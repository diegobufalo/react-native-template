import { AppTabs } from './AppTabs'

export function RootNavigator() {
  // TODO: gate de autenticação — quando houver login, troque por:
  //   const token = useAuthStore((s) => s.token)
  //   return token ? <AppTabs /> : <AuthStack />
  // (AuthStack: createNativeStackNavigator com Login/Cadastro)
  return <AppTabs />
}
