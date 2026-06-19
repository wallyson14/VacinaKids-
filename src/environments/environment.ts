/**
 * Configuração de ambiente (desenvolvimento).
 *
 * Para ativar o Firestore:
 *   1. Crie um projeto em https://console.firebase.google.com
 *   2. Cole as credenciais do app web em `firebase` abaixo
 *   3. Mude `useFirebase` para true
 *
 * Enquanto `useFirebase` for false (ou as credenciais forem placeholders),
 * o app roda 100% offline usando o repositório local (localStorage),
 * com os mesmos dados de seed — ideal para testar sem configurar nada.
 */
export const environment = {
  production: false,
  useFirebase: false,
  firebase: {
    apiKey: 'REPLACE_ME',
    authDomain: 'REPLACE_ME.firebaseapp.com',
    projectId: 'REPLACE_ME',
    storageBucket: 'REPLACE_ME.appspot.com',
    messagingSenderId: 'REPLACE_ME',
    appId: 'REPLACE_ME',
  },
};
