import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  getDocs,
  CollectionReference,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Identifiable, Repository } from './repository';

/**
 * Implementação do Repository sobre o Cloud Firestore.
 * Genérica: serve para qualquer coleção (crianças, vacinas, etc.).
 */
export class FirestoreRepository<T extends Identifiable>
  implements Repository<T>
{
  private readonly ref: CollectionReference;

  constructor(
    private readonly firestore: Firestore,
    private readonly path: string,
  ) {
    this.ref = collection(this.firestore, this.path);
  }

  list(): Observable<T[]> {
    return collectionData(this.ref, { idField: 'id' }) as Observable<T[]>;
  }

  async add(data: T): Promise<string> {
    const payload = this.strip(data);
    const created = await addDoc(this.ref, payload);
    return created.id;
  }

  async update(id: string, data: Partial<T>): Promise<void> {
    const payload = this.strip(data);
    await updateDoc(doc(this.firestore, this.path, id), payload);
  }

  async remove(id: string): Promise<void> {
    await deleteDoc(doc(this.firestore, this.path, id));
  }

  async isEmpty(): Promise<boolean> {
    const snap = await getDocs(this.ref);
    return snap.empty;
  }

  async bulkAdd(items: T[]): Promise<void> {
    await Promise.all(items.map((item) => this.add(item)));
  }

  /** Remove o campo id e valores undefined antes de gravar. */
  private strip(data: Partial<T>): Record<string, unknown> {
    const clone: Record<string, unknown> = { ...data };
    delete clone['id'];
    Object.keys(clone).forEach((k) => clone[k] === undefined && delete clone[k]);
    return clone;
  }
}
