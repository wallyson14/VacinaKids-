/**
 * Representa uma vacina do calendário (ex.: BCG, Pentavalente).
 * É uma entidade de catálogo, independente de qualquer criança.
 */
export interface VaccineData {
  id: string;
  name: string;
  /** Sigla/abreviação curta exibida em badges. */
  shortName: string;
  /** Doenças que a vacina previne. */
  protectsAgainst: string[];
  description: string;
  /** Via de administração (ex.: "Intramuscular"). */
  route?: string;
  /** Observações de bula / contraindicações resumidas. */
  notes?: string;
}

export class Vaccine implements VaccineData {
  id: string;
  name: string;
  shortName: string;
  protectsAgainst: string[];
  description: string;
  route?: string;
  notes?: string;

  constructor(data: VaccineData) {
    this.id = data.id;
    this.name = data.name;
    this.shortName = data.shortName;
    this.protectsAgainst = data.protectsAgainst ?? [];
    this.description = data.description;
    this.route = data.route;
    this.notes = data.notes;
  }

  /** Lista de doenças formatada para exibição. */
  get protectionSummary(): string {
    return this.protectsAgainst.join(', ');
  }

  static fromData(data: VaccineData): Vaccine {
    return new Vaccine(data);
  }
}

/**
 * Item do calendário nacional: associa uma vacina a uma dose
 * recomendada numa determinada idade (em meses a partir do nascimento).
 */
export interface ScheduleEntryData {
  id: string;
  vaccineId: string;
  /** Rótulo da dose (ex.: "1ª dose", "Reforço"). */
  doseLabel: string;
  /** Idade recomendada em meses (0 = ao nascer). */
  recommendedAgeMonths: number;
  /** Ordem de exibição quando há várias doses na mesma idade. */
  order: number;
}
