import { Component, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';

/** Placeholder amigável para listas vazias / ausência de dados. */
@Component({
  selector: 'vk-empty-state',
  standalone: true,
  imports: [IonIcon],
  template: `
    <div class="empty">
      <div class="empty__icon">
        <ion-icon [name]="icon"></ion-icon>
      </div>
      <h3>{{ title }}</h3>
      @if (message) {
        <p>{{ message }}</p>
      }
      <ng-content></ng-content>
    </div>
  `,
  styles: [
    `
      .empty {
        text-align: center;
        padding: 40px 20px;
        color: var(--vk-ink-soft);
      }
      .empty__icon {
        width: 72px;
        height: 72px;
        margin: 0 auto 14px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--vk-primary-tint);
        color: var(--ion-color-primary-shade);
        font-size: 34px;
      }
      h3 {
        margin: 0 0 6px;
        color: var(--vk-ink);
        font-size: 1.05rem;
      }
      p {
        margin: 0 auto;
        max-width: 320px;
        font-size: 0.9rem;
      }
    `,
  ],
})
export class EmptyStateComponent {
  @Input() icon = 'information-circle-outline';
  @Input() title = 'Nada por aqui';
  @Input() message?: string;
}
