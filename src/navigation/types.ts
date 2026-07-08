// ParamList tipado das rotas — fonte única de verdade da navegação.
// Telas com parâmetros: declare aqui (ex.: UserDetails: { userId: string }).
export type AppTabsParamList = {
  Home: undefined
  Users: undefined
}

declare global {
  namespace ReactNavigation {
    // Tipagem global: useNavigation() já sai tipado sem generics
    interface RootParamList extends AppTabsParamList {}
  }
}
