/**
 * Situação de uma dose de vacina para uma criança específica.
 * O cálculo é feito em tempo de execução pelo ImmunizationService,
 * cruzando a data de nascimento com o calendário nacional.
 */
export enum DoseStatus {
  /** Dose já aplicada e registrada no histórico. */
  Applied = 'applied',
  /** Dose dentro do prazo previsto, ainda não aplicada. */
  Upcoming = 'upcoming',
  /** Janela de aplicação aberta agora (mês previsto chegou). */
  Due = 'due',
  /** Data prevista já passou e a dose não foi aplicada — pendência. */
  Overdue = 'overdue',
}

/**
 * Situação vacinal consolidada de uma criança,
 * derivada do conjunto das suas doses.
 */
export enum ChildVaccinationStatus {
  /** Todas as doses previstas até a idade atual foram aplicadas. */
  UpToDate = 'up_to_date',
  /** Há doses na janela atual aguardando aplicação, sem atrasos. */
  Attention = 'attention',
  /** Há ao menos uma dose atrasada. */
  Overdue = 'overdue',
}

export enum Sex {
  Male = 'M',
  Female = 'F',
}

/** Metadados de apresentação (rótulo + cor) para cada status de dose. */
export const DOSE_STATUS_META: Record<
  DoseStatus,
  { label: string; color: string; icon: string }
> = {
  [DoseStatus.Applied]: { label: 'Aplicada', color: 'success', icon: 'checkmark-circle' },
  [DoseStatus.Due]: { label: 'Na hora', color: 'warning', icon: 'time' },
  [DoseStatus.Upcoming]: { label: 'Prevista', color: 'medium', icon: 'calendar' },
  [DoseStatus.Overdue]: { label: 'Atrasada', color: 'danger', icon: 'alert-circle' },
};

export const CHILD_STATUS_META: Record<
  ChildVaccinationStatus,
  { label: string; color: string; icon: string }
> = {
  [ChildVaccinationStatus.UpToDate]: {
    label: 'Em dia',
    color: 'success',
    icon: 'shield-checkmark',
  },
  [ChildVaccinationStatus.Attention]: {
    label: 'Atenção',
    color: 'warning',
    icon: 'time',
  },
  [ChildVaccinationStatus.Overdue]: {
    label: 'Pendência',
    color: 'danger',
    icon: 'alert-circle',
  },
};
