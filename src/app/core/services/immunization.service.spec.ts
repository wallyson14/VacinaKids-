import { ImmunizationService } from './immunization.service';
import { Child } from '../models/child.model';
import { Vaccine, ScheduleEntryData } from '../models/vaccine.model';
import { VaccinationRecord } from '../models/vaccination-record.model';
import { ChildVaccinationStatus, DoseStatus, Sex } from '../models/enums';

/**
 * Testes da regra de negócio central: classificação de doses e
 * derivação da situação vacinal. Cobrem explicitamente os 4 cenários
 * descritos no desafio.
 */
describe('ImmunizationService', () => {
  let service: ImmunizationService;

  // Vacina fictícia única usada em todo o cronograma de teste.
  const vaccine = new Vaccine({
    id: 'v1',
    name: 'Vacina Teste',
    shortName: 'VT',
    protectsAgainst: ['Doença X'],
    description: '...',
  });
  const vaccineMap = new Map<string, Vaccine>([['v1', vaccine]]);

  // Criança nascida em 01/01/2020.
  const child = new Child({
    name: 'Teste',
    birthDate: '2020-01-01',
    sex: Sex.Male,
  });

  /** Helper para criar um item do calendário. */
  const entry = (id: string, ageMonths: number): ScheduleEntryData => ({
    id,
    vaccineId: 'v1',
    doseLabel: `dose ${id}`,
    recommendedAgeMonths: ageMonths,
    order: 1,
  });

  /** Helper para criar um registro de aplicação. */
  const record = (entryId: string): VaccinationRecord =>
    new VaccinationRecord({
      childId: 'c1',
      scheduleEntryId: entryId,
      vaccineId: 'v1',
      appliedDate: '2020-01-01',
    });

  beforeEach(() => {
    service = new ImmunizationService();
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  describe('classificação de uma dose', () => {
    // Referência: 01/07/2020 (criança com 6 meses).
    const ref = new Date(2020, 6, 1);

    it('classifica como Aplicada quando há registro', () => {
      const summary = service.buildSummary(
        child,
        [entry('e0', 0)],
        vaccineMap,
        [record('e0')],
        ref,
      );
      expect(summary.doses[0].status).toBe(DoseStatus.Applied);
    });

    it('classifica como Prevista quando a data ainda não chegou', () => {
      const summary = service.buildSummary(
        child,
        [entry('eFut', 12)], // vence em 01/01/2021
        vaccineMap,
        [],
        ref,
      );
      expect(summary.doses[0].status).toBe(DoseStatus.Upcoming);
    });

    it('classifica como Na hora dentro da janela de tolerância (14 dias)', () => {
      const summary = service.buildSummary(
        child,
        [entry('e6', 6)], // vence exatamente na referência
        vaccineMap,
        [],
        ref,
      );
      expect(summary.doses[0].status).toBe(DoseStatus.Due);
    });

    it('classifica como Atrasada quando o prazo é ultrapassado (cenário 2)', () => {
      const summary = service.buildSummary(
        child,
        [entry('e2', 2)], // vence em 01/03/2020, ~4 meses antes
        vaccineMap,
        [],
        ref,
      );
      expect(summary.doses[0].status).toBe(DoseStatus.Overdue);
    });

    it('respeita o limite exato da tolerância', () => {
      const ref10 = new Date(2020, 0, 11); // 10 dias após o nascimento
      const ref20 = new Date(2020, 0, 21); // 20 dias após o nascimento
      const due = service.buildSummary(child, [entry('e0', 0)], vaccineMap, [], ref10);
      const over = service.buildSummary(child, [entry('e0', 0)], vaccineMap, [], ref20);
      expect(due.doses[0].status).toBe(DoseStatus.Due);
      expect(over.doses[0].status).toBe(DoseStatus.Overdue);
    });
  });

  describe('situação consolidada da criança', () => {
    const ref = new Date(2020, 6, 1);

    it('fica Em dia quando tudo previsto até hoje foi aplicado (cenário 1)', () => {
      const schedule = [entry('e0', 0), entry('e2', 2)];
      const summary = service.buildSummary(
        child,
        schedule,
        vaccineMap,
        [record('e0'), record('e2')],
        ref,
      );
      expect(summary.status).toBe(ChildVaccinationStatus.UpToDate);
      expect(summary.coverage).toBe(100);
    });

    it('fica em Atenção quando há dose na janela atual, sem atrasos', () => {
      const summary = service.buildSummary(
        child,
        [entry('e0', 0), entry('e6', 6)],
        vaccineMap,
        [record('e0')],
        ref,
      );
      expect(summary.status).toBe(ChildVaccinationStatus.Attention);
    });

    it('fica em Pendência quando há ao menos uma dose atrasada', () => {
      const summary = service.buildSummary(
        child,
        [entry('e0', 0), entry('e2', 2)],
        vaccineMap,
        [record('e0')], // e2 ficou atrasada
        ref,
      );
      expect(summary.status).toBe(ChildVaccinationStatus.Overdue);
      expect(summary.overdue.length).toBe(1);
    });

    it('calcula a cobertura considerando apenas o esperado até hoje', () => {
      // 1 aplicada, 1 atrasada, 1 futura → esperado=2, cobertura=50%
      const summary = service.buildSummary(
        child,
        [entry('e0', 0), entry('e2', 2), entry('eFut', 12)],
        vaccineMap,
        [record('e0')],
        ref,
      );
      expect(summary.appliedCount).toBe(1);
      expect(summary.expectedSoFar).toBe(2);
      expect(summary.coverage).toBe(50);
      expect(summary.upcoming.length).toBe(1);
    });
  });

  describe('ordenação e robustez', () => {
    const ref = new Date(2020, 6, 1);

    it('ordena as doses por data prevista', () => {
      const summary = service.buildSummary(
        child,
        [entry('e6', 6), entry('e0', 0), entry('e2', 2)],
        vaccineMap,
        [],
        ref,
      );
      const ids = summary.doses.map((d) => d.entry.id);
      expect(ids).toEqual(['e0', 'e2', 'e6']);
    });

    it('ignora itens cuja vacina não existe no catálogo', () => {
      const orphan: ScheduleEntryData = {
        id: 'x',
        vaccineId: 'inexistente',
        doseLabel: 'x',
        recommendedAgeMonths: 0,
        order: 1,
      };
      const summary = service.buildSummary(child, [orphan], vaccineMap, [], ref);
      expect(summary.doses.length).toBe(0);
    });
  });
});
