import { Injectable, inject } from '@angular/core';
import { Observable, combineLatest, map, of, switchMap } from 'rxjs';
import { Child } from '../models/child.model';
import { ImmunizationSummary } from '../models/immunization.model';
import { ChildService } from './child.service';
import { VaccineService } from './vaccine.service';
import { VaccinationService } from './vaccination.service';
import { ImmunizationService } from './immunization.service';

/** Criança acompanhada da sua situação vacinal calculada. */
export interface ChildOverview {
  child: Child;
  summary: ImmunizationSummary;
}

/**
 * Camada de orquestração (facade) que une crianças, calendário e
 * histórico através do ImmunizationService. Mantém as páginas enxutas.
 */
@Injectable({ providedIn: 'root' })
export class DashboardFacade {
  private readonly childService = inject(ChildService);
  private readonly vaccineService = inject(VaccineService);
  private readonly vaccinationService = inject(VaccinationService);
  private readonly immunization = inject(ImmunizationService);

  /** Visão geral de todas as crianças, com situação vacinal. */
  readonly overviews$: Observable<ChildOverview[]> = combineLatest([
    this.childService.children$,
    this.vaccineService.schedule$,
    this.vaccineService.vaccineMap$,
    this.vaccinationService.records$,
  ]).pipe(
    map(([children, schedule, vaccineMap, records]) =>
      children.map((child) => ({
        child,
        summary: this.immunization.buildSummary(
          child,
          schedule,
          vaccineMap,
          records.filter((r) => r.childId === child.id),
        ),
      })),
    ),
  );

  /** Situação vacinal de uma criança específica. */
  overviewForChild(childId: string): Observable<ChildOverview | undefined> {
    return this.childService.getById(childId).pipe(
      switchMap((child) => {
        if (!child) return of(undefined);
        return combineLatest([
          this.vaccineService.schedule$,
          this.vaccineService.vaccineMap$,
          this.vaccinationService.recordsForChild(childId),
        ]).pipe(
          map(([schedule, vaccineMap, records]) => ({
            child,
            summary: this.immunization.buildSummary(
              child,
              schedule,
              vaccineMap,
              records,
            ),
          })),
        );
      }),
    );
  }

  /** Indicadores agregados da família para o topo do dashboard. */
  readonly familyStats$ = this.overviews$.pipe(
    map((overviews) => ({
      childrenCount: overviews.length,
      overdueDoses: overviews.reduce((sum, o) => sum + o.summary.overdue.length, 0),
      pendingDoses: overviews.reduce((sum, o) => sum + o.summary.pending.length, 0),
    })),
  );
}
