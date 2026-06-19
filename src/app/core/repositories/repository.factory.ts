import { Injectable, inject } from '@angular/core';
import { Firestore } from '@angular/fire/firestore';
import { environment } from '../../../environments/environment';
import { Identifiable, Repository } from './repository';
import { FirestoreRepository } from './firestore.repository';
import { LocalRepository } from './local.repository';

/**
 * Decide, em um único lugar, qual implementação de Repository usar:
 * Firestore quando há credenciais válidas, senão o repositório local.
 * Os services de dados dependem apenas desta fábrica.
 */
@Injectable({ providedIn: 'root' })
export class RepositoryFactory {
  /** Firestore só é injetado quando o provider está registrado. */
  private readonly firestore = inject(Firestore, { optional: true });

  /** Verdadeiro quando o backend ativo é o Cloud Firestore. */
  readonly usingFirestore = environment.useFirebase && !!this.firestore;

  create<T extends Identifiable>(collectionName: string): Repository<T> {
    if (this.usingFirestore && this.firestore) {
      return new FirestoreRepository<T>(this.firestore, collectionName);
    }
    return new LocalRepository<T>(collectionName);
  }
}
