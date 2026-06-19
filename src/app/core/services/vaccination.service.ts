import { Injectable, inject } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import {
  VaccinationRecord,
  VaccinationRecordData,
} from '../models/vaccination-record.model';
import { Repository } from '../repositories/repository';
import { RepositoryFactory } from '../repositories/repository.factory';

/** Gerencia os registros de doses aplicadas (histórico vacinal). */
@Injectable({ providedIn: 'root' })
export class VaccinationService {
  private readonly repo: Repository<VaccinationRecordData> =
    inject(RepositoryFactory).create<VaccinationRecordData>('records');

  readonly records$: Observable<VaccinationRecord[]> = this.repo.list().pipe(
    map((items) => items.map(VaccinationRecord.fromData)),
    shareReplay(1),
  );

  /** Histórico de uma criança específica. */
  recordsForChild(childId: string): Observable<VaccinationRecord[]> {
    return this.records$.pipe(
      map((list) => list.filter((r) => r.childId === childId)),
    );
  }

  /** Registra uma dose como aplicada. */
  register(record: VaccinationRecord): Promise<string> {
    return this.repo.add(record.toData());
  }

  /** Desfaz o registro de uma dose. */
  remove(id: string): Promise<void> {
    return this.repo.remove(id);
  }
}
