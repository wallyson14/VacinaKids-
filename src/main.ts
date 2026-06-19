import { bootstrapApplication } from '@angular/platform-browser';
import {
  EnvironmentProviders,
  Provider,
  inject,
  provideAppInitializer,
} from '@angular/core';
import {
  PreloadAllModules,
  RouteReuseStrategy,
  provideRouter,
  withPreloading,
} from '@angular/router';
import {
  IonicRouteStrategy,
  provideIonicAngular,
} from '@ionic/angular/standalone';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

import { environment } from './environments/environment';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { SeedService } from './app/core/services/seed.service';

/**
 * Só registra os providers do Firebase quando o ambiente está
 * configurado para usá-lo. Em modo local, nada do Firebase é carregado.
 */
function firebaseProviders(): (Provider | EnvironmentProviders)[] {
  if (!environment.useFirebase) return [];
  return [
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideFirestore(() => getFirestore()),
  ];
}

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular({ mode: 'md' }),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    ...firebaseProviders(),
    // Popula os dados de demonstração antes de renderizar.
    provideAppInitializer(() => inject(SeedService).seed()),
  ],
}).catch((err) => console.error(err));
