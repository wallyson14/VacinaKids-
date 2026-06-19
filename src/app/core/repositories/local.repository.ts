import { BehaviorSubject, Observable } from 'rxjs';
import { Identifiable, Repository } from './repository';

/**
 * Implementação do Repository em memória + localStorage.
 * Permite rodar e demonstrar o app sem credenciais do Firebase,
 * mantendo exatamente o mesmo contrato. Os dados persistem entre
 * recargas no navegador.
 */
export class LocalRepository<T extends Identifiable> implements Repository<T> {
  private readonly storageKey: string;
  private readonly subject: BehaviorSubject<T[]>;

  constructor(collectionName: string) {
    this.storageKey = `vacina-kids:${collectionName}`;
    this.subject = new BehaviorSubject<T[]>(this.read());
  }

  list(): Observable<T[]> {
    return this.subject.asObservable();
  }

  async add(data: T): Promise<string> {
    const id = this.generateId();
    const items = this.read();
    items.push({ ...data, id });
    this.write(items);
    return id;
  }

  async update(id: string, data: Partial<T>): Promise<void> {
    const items = this.read().map((item) =>
      item.id === id ? { ...item, ...data, id } : item,
    );
    this.write(items);
  }

  async remove(id: string): Promise<void> {
    this.write(this.read().filter((item) => item.id !== id));
  }

  async isEmpty(): Promise<boolean> {
    return this.read().length === 0;
  }

  async bulkAdd(items: T[]): Promise<void> {
    const current = this.read();
    for (const item of items) {
      current.push({ ...item, id: item.id ?? this.generateId() });
    }
    this.write(current);
  }

  private read(): T[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as T[]) : [];
    } catch {
      return [];
    }
  }

  private write(items: T[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    this.subject.next(items);
  }

  private generateId(): string {
    return 'id-' + Math.random().toString(36).slice(2, 11);
  }
}
