/**
 * Configuração de produção. Para publicar com Firestore, preencha as
 * credenciais e mantenha `useFirebase: true`. Caso contrário, o app
 * publicado também funciona em modo local (localStorage).
 */
export const environment = {
  production: true,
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
