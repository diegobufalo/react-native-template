# react-native-template

Template React Native com **Expo** (TypeScript), estrutura *feature-based*, consumidor das APIs REST dos templates de back-end (`spring-boot-template` / `golang-template`). Inclui a feature de exemplo `users` de ponta a ponta: service → hook React Query (lista infinita) → tela, com formulário validado e testes.

## Stack

- **Expo SDK 57** (React Native 0.86, React 19)
- **React Navigation** — bottom tabs + native stack, rotas tipadas em `navigation/types.ts`
- **axios + @tanstack/react-query** — mesmo padrão do web; no mobile a listagem usa `useInfiniteQuery`
- **zustand** — sessão em memória, hidratada do storage seguro no boot
- **expo-secure-store** — token no Keychain (iOS) / Keystore (Android)
- **react-hook-form + zod** — formulários com validação de schema (via `Controller`)
- **styled-components/native** — theme tipado em `theme/`
- **Testes:** Jest (jest-expo) + @testing-library/react-native

## Como rodar

```bash
cp .env.example .env    # ajuste a EXPO_PUBLIC_API_URL (veja abaixo)
npm install
npm start               # Expo Dev Tools; 'a' para Android, 'i' para iOS, 'w' para web
```

Suba antes uma das APIs template em `http://localhost:8080`.

### URL da API por ambiente

`localhost` **não funciona** no emulador Android:

| Onde roda o app | `EXPO_PUBLIC_API_URL` |
|---|---|
| Emulador Android | `http://10.0.2.2:8080/api/v1` |
| Simulador iOS / web | `http://localhost:8080/api/v1` |
| Dispositivo físico (Expo Go) | `http://<IP-da-sua-maquina>:8080/api/v1` |

## Scripts

| Script | O que faz |
|---|---|
| `npm start` | Metro/Expo dev server |
| `npm run android` / `ios` / `web` | Abre direto na plataforma |
| `npm test` | Testes (Jest) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier em tudo |

## Estrutura

```
├── App.tsx              # Só providers (tema, query client, navegação) + boot da sessão
├── index.ts             # registerRootComponent (Expo)
└── src/
    ├── components/      # Genéricos: Button, TextField
    ├── features/
    │   └── users/
    │       ├── components/   # UserForm (RHF+zod), UserCard
    │       ├── hooks/        # useUsers (infinite), useCreateUser, useDeleteUser
    │       ├── screens/      # UsersScreen (FlatList + pull-to-refresh + infinite scroll)
    │       ├── services/     # Chamadas de API (funções puras)
    │       ├── types/
    │       └── index.ts      # Barrel: API pública da feature
    ├── hooks/           # Globais (useDebounce)
    ├── lib/             # api.ts (axios), query-client.ts
    ├── navigation/      # RootNavigator, AppTabs, types.ts (ParamList tipado)
    ├── screens/         # Telas fora de features (Home)
    ├── services/        # tokenStorage (expo-secure-store)
    ├── store/           # Zustand (auth, com hydrate no boot)
    ├── test/            # Helpers de render com providers
    ├── theme/           # Tokens + tipagem do DefaultTheme
    ├── types/           # Contrato da API: Page<T>, ApiError
    └── utils/           # Funções puras (formatDate)
```

## Convenções

- **Componente nunca chama o axios diretamente** — sempre service + hook de query/mutation.
- Token **nunca** em AsyncStorage puro: `services/tokenStorage.ts` usa o storage seguro do SO; o Zustand mantém em memória para os interceptors.
- Nenhuma cor/espaçamento hardcoded — tudo vem do `theme` via ThemeProvider.
- Navegação tipada: novas telas entram no ParamList em `navigation/types.ts`.
- Gate de autenticação: `RootNavigator` tem o `TODO` de onde plugar o `AuthStack`.
- Nos testes, o mock fica na **fronteira do service** (`jest.mock`) — os hooks e o React Query rodam de verdade.

### Pegadinha de teste que vale conhecer

O resultado dos hooks do React Query é um **proxy com tracked props**: só re-notifica render quando muda uma propriedade que já foi acessada. Em `renderHook`, espere (`waitFor`) pela propriedade que o teste realmente usa (ex.: `hasNextPage`), não por um `isSuccess` genérico — senão a atualização seguinte não dispara re-render e o teste trava no estado antigo.

## Criando uma nova feature

1. Crie `src/features/<nome>/` com `components/`, `hooks/`, `screens/`, `services/`, `types/` e `index.ts`.
2. Tipos em `types/`, chamadas em `services/`, React Query em `hooks/`.
3. Tela em `screens/` e registre a rota no ParamList + navigator.
4. Testes junto do código, mockando o service com `jest.mock`.
