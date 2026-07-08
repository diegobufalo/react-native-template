// Token nunca vai em storage puro — expo-secure-store usa o
// Keychain (iOS) / Keystore (Android) por baixo.
import * as SecureStore from 'expo-secure-store'

const TOKEN_KEY = 'auth_token'

export const tokenStorage = {
  save: (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  load: () => SecureStore.getItemAsync(TOKEN_KEY),
  clear: () => SecureStore.deleteItemAsync(TOKEN_KEY),
}
