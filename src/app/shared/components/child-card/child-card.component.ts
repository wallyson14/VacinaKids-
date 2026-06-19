import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon, IonRippleEffect } from '@ionic/angular/standalone';
import { ChildOverview } from '../../../core/services/dashboard.facade';
import { CHILD_STATUS_META } from '../../../core/models/enums';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { ProgressRingComponent } from '../progress-ring/progress-ring.component';

/**
 * Cartão que resume uma criança no dashboard: avatar, idade, situação
 * vacinal e cobertura. Totalmente reutilizável e navegável.
 */
@Component({
  selector: 'vk-child-card',
  standalone: true,
  imports: [
    RouterLink,
    IonIcon,
    IonRippleEffect,
    StatusBadgeComponent,
    ProgressRingComponent,
  ],
  templateUrl: './child-card.component.html',
  styleUrl: './child-card.component.scss',
})
export class ChildCardComponent {
  @Input({ required: true }) overview!: ChildOverview;

  readonly statusMeta = CHILD_STATUS_META;

  get child() {
    return this.overview.child;
  }

  get summary() {
    return this.overview.summary;
  }
}
