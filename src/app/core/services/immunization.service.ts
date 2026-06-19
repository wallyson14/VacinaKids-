import { Injectable } from '@angular/core';
import { Child } from '../models/child.model';
import { Vaccine, ScheduleEntryData } from '../models/vaccine.model';
import { VaccinationRecord } from '../models/vaccination-record.model';
import {
  DoseStatusItem,
  ImmunizationSummary,
} from '../models/immunization.model';
import { ChildVaccinationStatus, DoseStatus } from '../models/enums';
import { DateUtil } from '../utils/date.util';

/**
 * Regra de negócio central da aplicação.
 *
 * Cruza a data de nascimento de uma criança com o calendário nacional
 * e o histórico de doses aplicadas, classificando cada dose em:
 *   Aplicada · Em dia (janela aberta) · Prevista (futura) · Atrasada.
 *
 * É um serviço PURO: não conhece Firestore nem UI, o que o torna
 * facilmente testável e reutilizável.
 */
@Injectable({ providedIn: 'root' })
export class ImmunizationService {
  /** Tolerância (dias) após a data prevista antes de considerar atraso. */
  private static readonly GRACE_DAYS = 14;

  /**
   * Produz a situação vacinal completa de uma criança.
   * @param reference data de referência (default: hoje) — facilita testes.
   */
  buildSummary(
    child: Child,
    schedule: ScheduleEntryData[],
    vaccines: Map<string, Vaccine>,
    records: VaccinationRecord[],
    reference: Date = DateUtil.today(),
  ): ImmunizationSummary {
    const recordByEntry = new Map<string, VaccinationRecord>();
    for (const record of records) {
      recordByEntry.set(record.scheduleEntryId, record);
    }

    const doses = schedule
      .map((entry) =>
        this.classifyDose(child, entry, vaccines, recordByEntry, reference),
      )
      .filter((d): d is DoseStatusItem => d !== null)
      .sort((a, b) => {
        const diff = a.dueDate.getTime() - b.dueDate.getTime();
        return diff !== 0 ? diff : a.entry.order - b.entry.order;
      });

    return new ImmunizationSummary(doses, this.deriveChildStatus(doses));
  }

  /** Classifica uma única dose do calendário. */
  private classifyDose(
    child: Child,
    entry: ScheduleEntryData,
    vaccines: Map<string, Vaccine>,
    recordByEntry: Map<string, VaccinationRecord>,
    reference: Date,
  ): DoseStatusItem | null {
    const vaccine = vaccines.get(entry.vaccineId);
    if (!vaccine) return null;

    const dueDate = DateUtil.addMonths(
      child.birthDate,
      entry.recommendedAgeMonths,
    );
    const record = recordByEntry.get(entry.id);

    const status = record
      ? DoseStatus.Applied
      : this.classifyPending(dueDate, reference);

    return new DoseStatusItem(entry, vaccine, status, dueDate, record);
  }

  /** Status de uma dose ainda não aplicada, em relação à data prevista. */
  private classifyPending(dueDate: Date, reference: Date): DoseStatus {
    const diffDays = Math.floor(
      (reference.getTime() - dueDate.getTime()) / 86_400_000,
    );
    if (diffDays < 0) return DoseStatus.Upcoming; // prevista para o futuro
    if (diffDays <= ImmunizationService.GRACE_DAYS) return DoseStatus.Due; // janela aberta
    return DoseStatus.Overdue; // prazo ultrapassado
  }

  /** Consolida o status da criança a partir das doses. */
  private deriveChildStatus(doses: DoseStatusItem[]): ChildVaccinationStatus {
    if (doses.some((d) => d.status === DoseStatus.Overdue)) {
      return ChildVaccinationStatus.Overdue;
    }
    if (doses.some((d) => d.status === DoseStatus.Due)) {
      return ChildVaccinationStatus.Attention;
    }
    return ChildVaccinationStatus.UpToDate;
  }
}
