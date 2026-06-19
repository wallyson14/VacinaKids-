import { ScheduleEntryData, VaccineData } from '../models/vaccine.model';

/**
 * Catálogo de vacinas baseado no Calendário Nacional de Vacinação (PNI)
 * para crianças. Dados de referência usados como seed do Firestore.
 */
export const VACCINE_CATALOG: VaccineData[] = [
  {
    id: 'bcg',
    name: 'BCG',
    shortName: 'BCG',
    protectsAgainst: ['Formas graves de tuberculose'],
    description:
      'Protege contra as formas graves da tuberculose (miliar e meníngea). Dose única aplicada ao nascer.',
    route: 'Intradérmica',
    notes: 'Deixa cicatriz característica no braço direito.',
  },
  {
    id: 'hepatite-b',
    name: 'Hepatite B',
    shortName: 'Hep B',
    protectsAgainst: ['Hepatite B'],
    description:
      'Previne a infecção pelo vírus da hepatite B. A primeira dose deve ser aplicada nas primeiras 24 horas de vida.',
    route: 'Intramuscular',
  },
  {
    id: 'pentavalente',
    name: 'Pentavalente (DTP + Hib + Hep B)',
    shortName: 'Penta',
    protectsAgainst: [
      'Difteria',
      'Tétano',
      'Coqueluche',
      'Hepatite B',
      'Haemophilus influenzae b',
    ],
    description:
      'Vacina combinada que protege contra cinco doenças em uma única aplicação.',
    route: 'Intramuscular',
  },
  {
    id: 'vip',
    name: 'Poliomielite inativada (VIP)',
    shortName: 'VIP',
    protectsAgainst: ['Poliomielite (paralisia infantil)'],
    description: 'Vacina injetável contra a poliomielite.',
    route: 'Intramuscular',
  },
  {
    id: 'vopb',
    name: 'Poliomielite oral (VOP)',
    shortName: 'VOP',
    protectsAgainst: ['Poliomielite (paralisia infantil)'],
    description: 'Reforço da proteção contra a poliomielite, em gotas.',
    route: 'Oral',
  },
  {
    id: 'pneumo10',
    name: 'Pneumocócica 10-valente',
    shortName: 'Pneumo 10',
    protectsAgainst: ['Pneumonia', 'Otite', 'Meningite pneumocócica'],
    description:
      'Protege contra doenças causadas pelo pneumococo, como pneumonia e meningite.',
    route: 'Intramuscular',
  },
  {
    id: 'rotavirus',
    name: 'Rotavírus humano',
    shortName: 'Rota',
    protectsAgainst: ['Diarreia grave por rotavírus'],
    description:
      'Previne a gastroenterite grave causada pelo rotavírus. Há limite de idade para aplicação.',
    route: 'Oral',
    notes: 'A 1ª dose deve ocorrer até 3 meses e 15 dias.',
  },
  {
    id: 'meningoc',
    name: 'Meningocócica C (conjugada)',
    shortName: 'Meningo C',
    protectsAgainst: ['Meningite meningocócica C'],
    description: 'Protege contra a doença meningocócica do sorogrupo C.',
    route: 'Intramuscular',
  },
  {
    id: 'febre-amarela',
    name: 'Febre amarela',
    shortName: 'F. Amarela',
    protectsAgainst: ['Febre amarela'],
    description:
      'Vacina de vírus atenuado contra a febre amarela. Indicada a partir dos 9 meses.',
    route: 'Subcutânea',
  },
  {
    id: 'triplice-viral',
    name: 'Tríplice viral (SCR)',
    shortName: 'SCR',
    protectsAgainst: ['Sarampo', 'Caxumba', 'Rubéola'],
    description: 'Protege contra sarampo, caxumba e rubéola.',
    route: 'Subcutânea',
  },
  {
    id: 'tetra-viral',
    name: 'Tetra viral (SCRV)',
    shortName: 'SCRV',
    protectsAgainst: ['Sarampo', 'Caxumba', 'Rubéola', 'Varicela'],
    description:
      'Combina a tríplice viral com a proteção contra a varicela (catapora).',
    route: 'Subcutânea',
  },
  {
    id: 'dtp',
    name: 'DTP (tríplice bacteriana)',
    shortName: 'DTP',
    protectsAgainst: ['Difteria', 'Tétano', 'Coqueluche'],
    description: 'Reforço contra difteria, tétano e coqueluche.',
    route: 'Intramuscular',
  },
  {
    id: 'hepatite-a',
    name: 'Hepatite A',
    shortName: 'Hep A',
    protectsAgainst: ['Hepatite A'],
    description: 'Previne a infecção pelo vírus da hepatite A.',
    route: 'Intramuscular',
  },
  {
    id: 'varicela',
    name: 'Varicela (catapora)',
    shortName: 'Varicela',
    protectsAgainst: ['Varicela (catapora)'],
    description: 'Reforço da proteção contra a catapora.',
    route: 'Subcutânea',
  },
];

/**
 * Cronograma de doses por idade (em meses). Cada item liga uma vacina
 * a uma dose específica numa idade recomendada.
 */
export const VACCINE_SCHEDULE: ScheduleEntryData[] = [
  // Ao nascer
  { id: 'bcg-u', vaccineId: 'bcg', doseLabel: 'Dose única', recommendedAgeMonths: 0, order: 1 },
  { id: 'hepb-0', vaccineId: 'hepatite-b', doseLabel: 'Ao nascer', recommendedAgeMonths: 0, order: 2 },

  // 2 meses
  { id: 'penta-1', vaccineId: 'pentavalente', doseLabel: '1ª dose', recommendedAgeMonths: 2, order: 1 },
  { id: 'vip-1', vaccineId: 'vip', doseLabel: '1ª dose', recommendedAgeMonths: 2, order: 2 },
  { id: 'pneumo-1', vaccineId: 'pneumo10', doseLabel: '1ª dose', recommendedAgeMonths: 2, order: 3 },
  { id: 'rota-1', vaccineId: 'rotavirus', doseLabel: '1ª dose', recommendedAgeMonths: 2, order: 4 },

  // 3 meses
  { id: 'meningo-1', vaccineId: 'meningoc', doseLabel: '1ª dose', recommendedAgeMonths: 3, order: 1 },

  // 4 meses
  { id: 'penta-2', vaccineId: 'pentavalente', doseLabel: '2ª dose', recommendedAgeMonths: 4, order: 1 },
  { id: 'vip-2', vaccineId: 'vip', doseLabel: '2ª dose', recommendedAgeMonths: 4, order: 2 },
  { id: 'pneumo-2', vaccineId: 'pneumo10', doseLabel: '2ª dose', recommendedAgeMonths: 4, order: 3 },
  { id: 'rota-2', vaccineId: 'rotavirus', doseLabel: '2ª dose', recommendedAgeMonths: 4, order: 4 },

  // 5 meses
  { id: 'meningo-2', vaccineId: 'meningoc', doseLabel: '2ª dose', recommendedAgeMonths: 5, order: 1 },

  // 6 meses
  { id: 'penta-3', vaccineId: 'pentavalente', doseLabel: '3ª dose', recommendedAgeMonths: 6, order: 1 },
  { id: 'vip-3', vaccineId: 'vip', doseLabel: '3ª dose', recommendedAgeMonths: 6, order: 2 },

  // 9 meses
  { id: 'fa-1', vaccineId: 'febre-amarela', doseLabel: '1ª dose', recommendedAgeMonths: 9, order: 1 },

  // 12 meses
  { id: 'pneumo-r', vaccineId: 'pneumo10', doseLabel: 'Reforço', recommendedAgeMonths: 12, order: 1 },
  { id: 'meningo-r', vaccineId: 'meningoc', doseLabel: 'Reforço', recommendedAgeMonths: 12, order: 2 },
  { id: 'scr-1', vaccineId: 'triplice-viral', doseLabel: '1ª dose', recommendedAgeMonths: 12, order: 3 },

  // 15 meses
  { id: 'dtp-r1', vaccineId: 'dtp', doseLabel: '1º reforço', recommendedAgeMonths: 15, order: 1 },
  { id: 'vop-r1', vaccineId: 'vopb', doseLabel: '1º reforço', recommendedAgeMonths: 15, order: 2 },
  { id: 'scrv-1', vaccineId: 'tetra-viral', doseLabel: 'Dose única', recommendedAgeMonths: 15, order: 3 },
  { id: 'hepa-1', vaccineId: 'hepatite-a', doseLabel: 'Dose única', recommendedAgeMonths: 15, order: 4 },

  // 4 anos (48 meses)
  { id: 'dtp-r2', vaccineId: 'dtp', doseLabel: '2º reforço', recommendedAgeMonths: 48, order: 1 },
  { id: 'vop-r2', vaccineId: 'vopb', doseLabel: '2º reforço', recommendedAgeMonths: 48, order: 2 },
  { id: 'fa-r', vaccineId: 'febre-amarela', doseLabel: 'Reforço', recommendedAgeMonths: 48, order: 3 },
  { id: 'varicela-1', vaccineId: 'varicela', doseLabel: 'Dose única', recommendedAgeMonths: 48, order: 4 },
];
