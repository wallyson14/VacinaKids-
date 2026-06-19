export interface CampaignData {
  id?: string;
  title: string;
  /** Resumo curto exibido no card. */
  summary: string;
  description: string;
  /** Público-alvo (ex.: "Crianças de 6 meses a 5 anos"). */
  targetAudience: string;
  /** Período em ISO. */
  startDate: string;
  endDate: string;
  /** Vacina relacionada, quando houver. */
  vaccineId?: string;
  /** Cor de destaque do card (token da paleta). */
  accent?: 'green' | 'yellow' | 'orange';
}

/**
 * Campanha de vacinação. Sabe dizer se está ativa em relação a uma data.
 */
export class Campaign implements CampaignData {
  id?: string;
  title: string;
  summary: string;
  description: string;
  targetAudience: string;
  startDate: string;
  endDate: string;
  vaccineId?: string;
  accent?: 'green' | 'yellow' | 'orange';

  constructor(data: CampaignData) {
    this.id = data.id;
    this.title = data.title;
    this.summary = data.summary;
    this.description = data.description;
    this.targetAudience = data.targetAudience;
    this.startDate = data.startDate;
    this.endDate = data.endDate;
    this.vaccineId = data.vaccineId;
    this.accent = data.accent;
  }

  /** A campanha está vigente na data de referência? */
  isActive(reference: Date = new Date()): boolean {
    const start = new Date(this.startDate + 'T00:00:00');
    const end = new Date(this.endDate + 'T23:59:59');
    return reference >= start && reference <= end;
  }

  /** Dias restantes até o encerramento (negativo se já encerrada). */
  daysRemaining(reference: Date = new Date()): number {
    const end = new Date(this.endDate + 'T23:59:59');
    return Math.ceil((end.getTime() - reference.getTime()) / 86_400_000);
  }

  toData(): CampaignData {
    const data: CampaignData = {
      title: this.title,
      summary: this.summary,
      description: this.description,
      targetAudience: this.targetAudience,
      startDate: this.startDate,
      endDate: this.endDate,
    };
    if (this.id) data.id = this.id;
    if (this.vaccineId) data.vaccineId = this.vaccineId;
    if (this.accent) data.accent = this.accent;
    return data;
  }

  static fromData(data: CampaignData): Campaign {
    return new Campaign(data);
  }
}
