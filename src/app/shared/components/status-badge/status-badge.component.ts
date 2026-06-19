import { Component, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';

/**
 * Selo de status reutilizável (situação da criança ou de uma dose).
 * Recebe cor/ícone/rótulo já resolvidos a partir dos metadados de enum.
 */
@Component({
  selector: 'vk-status-badge',
  standalone: true,
  imports: [IonIcon],
  template: `
    <span class="badge" [class]="'badge--' + color" [class.badge--sm]="size === 'sm'">
      @if (icon) {
        <ion-icon [name]="icon" aria-hidden="true"></ion-icon>
      }
      <span>{{ label }}</span>
    </span>
  `,
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  @Input() label = '';
  @Input() icon?: string;
  /** Token de cor Ionic: success | warning | danger | medium | primary */
  @Input() color: 'success' | 'warning' | 'danger' | 'medium' | 'primary' = 'medium';
  @Input() size: 'md' | 'sm' = 'md';
}
