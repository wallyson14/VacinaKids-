import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Child, ChildData } from '../models/child.model';
import { Repository } from '../repositories/repository';
import { RepositoryFactory } from '../repositories/repository.factory';

@Injectable({ providedIn: 'root' })
export class ChildService {
  private readonly repo: Repository<ChildData> =
    inject(RepositoryFactory).create<ChildData>('children');

  /** Lista reativa de crianças, já como instâncias de domínio. */
  readonly children$: Observable<Child[]> = this.repo
    .list()
    .pipe(map((items) => items.map(Child.fromData)));

  getById(id: string): Observable<Child | undefined> {
    return this.children$.pipe(map((list) => list.find((c) => c.id === id)));
  }

  add(child: Child): Promise<string> {
    return this.repo.add(child.toData());
  }

  update(id: string, child: Child): Promise<void> {
    return this.repo.update(id, child.toData());
  }

  remove(id: string): Promise<void> {
    return this.repo.remove(id);
  }
}
