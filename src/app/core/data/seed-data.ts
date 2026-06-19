import { CampaignData } from '../models/campaign.model';
import { ChildData } from '../models/child.model';
import { Sex } from '../models/enums';

/**
 * Dados de demonstração usados para popular o Firestore na primeira
 * execução (SeedService). Foram desenhados para cobrir os 4 cenários
 * do desafio:
 *  - Helena: bebê com dose de 9 meses ATRASADA (cenário 2 / pendência).
 *  - Miguel: criança totalmente em dia (cenário 1).
 *  - Théo: recém-nascido com doses futuras previstas (cenário 1).
 *  - Os três pertencem à mesma família (cenário 4).
 */
export interface SeedChild {
  data: ChildData;
  /** IDs de itens do calendário (ScheduleEntry) já aplicados. */
  appliedEntryIds: string[];
}

export const SEED_CHILDREN: SeedChild[] = [
  {
    data: {
      name: 'Helena Souza',
      birthDate: '2025-08-01',
      sex: Sex.Female,
      guardianName: 'Ana Souza',
      avatarColor: '#FDA769',
    },
    // Em dia até os 6 meses, mas a dose de febre amarela (9m) ficou atrasada.
    appliedEntryIds: [
      'bcg-u', 'hepb-0',
      'penta-1', 'vip-1', 'pneumo-1', 'rota-1',
      'meningo-1',
      'penta-2', 'vip-2', 'pneumo-2', 'rota-2',
      'meningo-2',
      'penta-3', 'vip-3',
    ],
  },
  {
    data: {
      name: 'Miguel Souza',
      birthDate: '2023-02-15',
      sex: Sex.Male,
      guardianName: 'Ana Souza',
      avatarColor: '#ABC270',
    },
    // Totalmente em dia (todas as doses até 15 meses; reforço de 4 anos ainda não chegou).
    appliedEntryIds: [
      'bcg-u', 'hepb-0',
      'penta-1', 'vip-1', 'pneumo-1', 'rota-1',
      'meningo-1',
      'penta-2', 'vip-2', 'pneumo-2', 'rota-2',
      'meningo-2',
      'penta-3', 'vip-3',
      'fa-1',
      'pneumo-r', 'meningo-r', 'scr-1',
      'dtp-r1', 'vop-r1', 'scrv-1', 'hepa-1',
    ],
  },
  {
    data: {
      name: 'Théo Souza',
      birthDate: '2026-05-20',
      sex: Sex.Male,
      guardianName: 'Ana Souza',
      avatarColor: '#FEC868',
    },
    // Recém-nascido: tomou as doses do nascimento, próximas são futuras.
    appliedEntryIds: ['bcg-u', 'hepb-0'],
  },
];

export const SEED_CAMPAIGNS: CampaignData[] = [
  {
    title: 'Campanha Nacional contra a Poliomielite',
    summary: 'Vacinação de crianças menores de 5 anos contra a paralisia infantil.',
    description:
      'Todas as crianças de 1 a 4 anos devem ser levadas a um posto de saúde para atualização da caderneta e dose da vacina contra a poliomielite, independentemente do esquema anterior.',
    targetAudience: 'Crianças de 1 a 4 anos, 11 meses e 29 dias',
    startDate: '2026-06-01',
    endDate: '2026-07-15',
    vaccineId: 'vopb',
    accent: 'orange',
  },
  {
    title: 'Multivacinação Infantil 2026',
    summary: 'Atualização da caderneta de vacinação de crianças e adolescentes.',
    description:
      'Ação para atualizar a situação vacinal de crianças e adolescentes menores de 15 anos. Leve a caderneta para que a equipe verifique e aplique as doses em atraso.',
    targetAudience: 'Crianças e adolescentes menores de 15 anos',
    startDate: '2026-06-10',
    endDate: '2026-06-30',
    accent: 'green',
  },
  {
    title: 'Campanha contra o Sarampo',
    summary: 'Reforço da vacina tríplice viral diante de novos casos na região.',
    description:
      'Diante do aumento de casos de sarampo, as crianças a partir de 12 meses devem estar com a tríplice viral em dia. Procure a unidade de saúde mais próxima.',
    targetAudience: 'Crianças a partir de 12 meses',
    startDate: '2026-05-15',
    endDate: '2026-08-31',
    vaccineId: 'triplice-viral',
    accent: 'yellow',
  },
];
