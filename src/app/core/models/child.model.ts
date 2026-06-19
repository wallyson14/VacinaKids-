import { Sex } from './enums';

export interface ChildData {
  id?: string;
  name: string;
  /** Data de nascimento em ISO (YYYY-MM-DD). */
  birthDate: string;
  sex: Sex;
  /** Nome do responsável (vínculo familiar). */
  guardianName?: string;
  /** Cor de avatar para diferenciar visualmente os filhos. */
  avatarColor?: string;
  notes?: string;
}

/**
 * Criança acompanhada na plataforma. Encapsula o cálculo de idade,
 * que é a base para determinar quais vacinas são previstas.
 */
export class Child implements ChildData {
  id?: string;
  name: string;
  birthDate: string;
  sex: Sex;
  guardianName?: string;
  avatarColor?: string;
  notes?: string;

  constructor(data: ChildData) {
    this.id = data.id;
    this.name = data.name;
    this.birthDate = data.birthDate;
    this.sex = data.sex;
    this.guardianName = data.guardianName;
    this.avatarColor = data.avatarColor;
    this.notes = data.notes;
  }

  /** Iniciais para o avatar (até 2 letras). */
  get initials(): string {
    return this.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  /** Idade total em meses, considerando a data atual (ou `reference`). */
  ageInMonths(reference: Date = new Date()): number {
    const birth = new Date(this.birthDate + 'T00:00:00');
    let months =
      (reference.getFullYear() - birth.getFullYear()) * 12 +
      (reference.getMonth() - birth.getMonth());
    if (reference.getDate() < birth.getDate()) {
      months -= 1;
    }
    return Math.max(0, months);
  }

  /** Idade formatada de forma amigável (ex.: "1 ano e 3 meses"). */
  formattedAge(reference: Date = new Date()): string {
    const total = this.ageInMonths(reference);
    const years = Math.floor(total / 12);
    const months = total % 12;
    const parts: string[] = [];
    if (years > 0) parts.push(`${years} ${years === 1 ? 'ano' : 'anos'}`);
    if (months > 0) parts.push(`${months} ${months === 1 ? 'mês' : 'meses'}`);
    if (parts.length === 0) return 'Recém-nascido';
    return parts.join(' e ');
  }

  /** Serializa para gravação no Firestore (remove undefined). */
  toData(): ChildData {
    const data: ChildData = {
      name: this.name,
      birthDate: this.birthDate,
      sex: this.sex,
    };
    if (this.id) data.id = this.id;
    if (this.guardianName) data.guardianName = this.guardianName;
    if (this.avatarColor) data.avatarColor = this.avatarColor;
    if (this.notes) data.notes = this.notes;
    return data;
  }

  static fromData(data: ChildData): Child {
    return new Child(data);
  }
}
