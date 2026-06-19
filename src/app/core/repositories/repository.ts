import { Observable } from 'rxjs';

/** Entidade persistível: possui um id opcional (atribuído na criação). */
export interface Identifiable {
  id?: string;
}

/**
 * Contrato de persistência usado por todos os services de dados.
 * Permite trocar a implementação (Firestore ⇄ local) sem alterar
 * quem consome — princípio de inversão de dependência.
 */
export interface Repository<T extends Identifiable> {
  /** Stream reativo com todos os documentos da coleção. */
  list(): Observable<T[]>;
  /** Cria um documento e retorna o id gerado. */
  add(data: T): Promise<string>;
  /** Atualiza um documento existente. */
  update(id: string, data: Partial<T>): Promise<void>;
  /** Remove um documento. */
  remove(id: string): Promise<void>;
  /** Indica se a coleção está vazia (usado pelo seed). */
  isEmpty(): Promise<boolean>;
  /** Insere vários documentos de uma vez (seed). */
  bulkAdd(items: T[]): Promise<void>;
}
