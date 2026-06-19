import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon, IonButton } from '@ionic/angular/standalone';
import { DoseStatusItem } from '../../../core/models/immunization.model';
import { DOSE_STATUS_META } from '../../../core/models/enums';
import { DateUtil } from '../../../core/utils/date.util';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

/**
 * Linha que representa UMA dose na situação vacinal de uma criança.
 * Mostra vacina, dose, data prevista/aplicada, status e ações.
 */
@Component({
  selector: 'vk-dose-item',
  standalone: true,
  imports: [RouterLink, IonIcon, IonButton, StatusBadgeComponent],
  templateUrl: './dose-item.component.html',
  styleUrl: './dose-item.component.scss',
})
export class DoseItemComponent {
  @Input({ required: true }) dose!: DoseStatusItem;
  /** Exibe botões de ação (registrar/desfazer). */
  @Input() actionable = true;

  @Output() apply = new EventEmitter<DoseStatusItem>();
  @Output() undo = new EventEmitter<DoseStatusItem>();

  readonly meta = DOSE_STATUS_META;

  get statusMeta() {
    return this.meta[this.dose.status];
  }

  /** Data relevante: aplicação (se aplicada) ou prevista. */
  get dateLabel(): string {
    if (this.dose.isApplied && this.dose.record) {
      return 'Aplicada em ' + DateUtil.formatBr(this.dose.record.appliedDate);
    }
    return 'Prevista para ' + DateUtil.formatBrDate(this.dose.dueDate);
  }
}
