/**
 * Registro de uma dose efetivamente aplicada numa criança.
 * Liga-se a um item do calendário (scheduleEntryId).
 */
export interface VaccinationRecordData {
  id?: string;
  childId: string;
  scheduleEntryId: string;
  vaccineId: string;
  /** Data de aplicação em ISO (YYYY-MM-DD). */
  appliedDate: string;
  /** Local de aplicação (UBS, clínica...). */
  location?: string;
  /** Lote da vacina, quando informado. */
  batch?: string;
  notes?: string;
}

export class VaccinationRecord implements VaccinationRecordData {
  id?: string;
  childId: string;
  scheduleEntryId: string;
  vaccineId: string;
  appliedDate: string;
  location?: string;
  batch?: string;
  notes?: string;

  constructor(data: VaccinationRecordData) {
    this.id = data.id;
    this.childId = data.childId;
    this.scheduleEntryId = data.scheduleEntryId;
    this.vaccineId = data.vaccineId;
    this.appliedDate = data.appliedDate;
    this.location = data.location;
    this.batch = data.batch;
    this.notes = data.notes;
  }

  toData(): VaccinationRecordData {
    const data: VaccinationRecordData = {
      childId: this.childId,
      scheduleEntryId: this.scheduleEntryId,
      vaccineId: this.vaccineId,
      appliedDate: this.appliedDate,
    };
    if (this.id) data.id = this.id;
    if (this.location) data.location = this.location;
    if (this.batch) data.batch = this.batch;
    if (this.notes) data.notes = this.notes;
    return data;
  }

  static fromData(data: VaccinationRecordData): VaccinationRecord {
    return new VaccinationRecord(data);
  }
}
