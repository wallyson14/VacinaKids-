import { Vaccine, ScheduleEntryData } from './vaccine.model';
import { VaccinationRecord } from './vaccination-record.model';
import { ChildVaccinationStatus, DoseStatus } from './enums';

/**
 * Resultado do cruzamento de UMA dose do calendário com o histórico
 * de uma criança. É um objeto de visão (não persistido), produzido
 * pelo ImmunizationService.
 */
export class DoseStatusItem {
  constructor(
    public readonly entry: ScheduleEntryData,
    public readonly vaccine: Vaccine,
    public readonly status: DoseStatus,
    /** Data prevista calculada (nascimento + idade recomendada). */
    public readonly dueDate: Date,
    /** Registro de aplicação, se a dose já foi aplicada. */
    public readonly record?: VaccinationRecord,
  ) {}

  get isApplied(): boolean {
    return this.status === DoseStatus.Applied;
  }

  get isOverdue(): boolean {
    return this.status === DoseStatus.Overdue;
  }

  get isPending(): boolean {
    return (
      this.status === DoseStatus.Overdue ||
      this.status === DoseStatus.Due ||
      this.status === DoseStatus.Upcoming
    );
  }
}

/**
 * Situação vacinal completa de uma criança: lista de doses + resumo.
 */
export class ImmunizationSummary {
  constructor(
    public readonly doses: DoseStatusItem[],
    public readonly status: ChildVaccinationStatus,
  ) {}

  get applied(): DoseStatusItem[] {
    return this.doses.filter((d) => d.status === DoseStatus.Applied);
  }

  get overdue(): DoseStatusItem[] {
    return this.doses.filter((d) => d.status === DoseStatus.Overdue);
  }

  get due(): DoseStatusItem[] {
    return this.doses.filter((d) => d.status === DoseStatus.Due);
  }

  get upcoming(): DoseStatusItem[] {
    return this.doses.filter((d) => d.status === DoseStatus.Upcoming);
  }

  /** Doses que pedem atenção do responsável (atrasadas + na janela). */
  get pending(): DoseStatusItem[] {
    return [...this.overdue, ...this.due];
  }

  /** Total de doses já cumpridas até hoje (aplicadas / previstas até agora). */
  get appliedCount(): number {
    return this.applied.length;
  }

  /** Doses que já deveriam ter sido tomadas até hoje (aplicadas + atrasadas + na janela). */
  get expectedSoFar(): number {
    return this.applied.length + this.overdue.length + this.due.length;
  }

  /** Percentual de cobertura considerando o que já era esperado. */
  get coverage(): number {
    if (this.expectedSoFar === 0) return 100;
    return Math.round((this.appliedCount / this.expectedSoFar) * 100);
  }
}
