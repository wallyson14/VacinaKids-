import { Injectable, inject } from '@angular/core';
import { Observable, combineLatest, map, shareReplay } from 'rxjs';
import { Vaccine, VaccineData, ScheduleEntryData } from '../models/vaccine.model';
import { Repository } from '../repositories/repository';
import { RepositoryFactory } from '../repositories/repository.factory';

@Injectable({ providedIn: 'root' })
export class VaccineService {
  private readonly factory = inject(RepositoryFactory);
  private readonly vaccineRepo: Repository<VaccineData> =
    this.factory.create<VaccineData>('vaccines');
  private readonly scheduleRepo: Repository<ScheduleEntryData> =
    this.factory.create<ScheduleEntryData>('schedule');

  /** Catálogo de vacinas como instâncias de domínio. */
  readonly vaccines$: Observable<Vaccine[]> = this.vaccineRepo.list().pipe(
    map((items) => items.map(Vaccine.fromData)),
    shareReplay(1),
  );

  /** Cronograma de doses do calendário nacional. */
  readonly schedule$: Observable<ScheduleEntryData[]> = this.scheduleRepo
    .list()
    .pipe(shareReplay(1));

  /** Mapa id → Vaccine para lookups rápidos nos cálculos. */
  readonly vaccineMap$: Observable<Map<string, Vaccine>> = this.vaccines$.pipe(
    map((list) => new Map(list.map((v) => [v.id, v]))),
    shareReplay(1),
  );

  getById(id: string): Observable<Vaccine | undefined> {
    return this.vaccines$.pipe(map((list) => list.find((v) => v.id === id)));
  }

  /** Itens do calendário associados a uma vacina. */
  scheduleForVaccine(vaccineId: string): Observable<ScheduleEntryData[]> {
    return this.schedule$.pipe(
      map((entries) =>
        entries
          .filter((e) => e.vaccineId === vaccineId)
          .sort((a, b) => a.recommendedAgeMonths - b.recommendedAgeMonths),
      ),
    );
  }

  /** Vacina + seus itens de calendário (para a tela de detalhe). */
  detail(
    vaccineId: string,
  ): Observable<{ vaccine?: Vaccine; entries: ScheduleEntryData[] }> {
    return combineLatest([
      this.getById(vaccineId),
      this.scheduleForVaccine(vaccineId),
    ]).pipe(map(([vaccine, entries]) => ({ vaccine, entries })));
  }
}
