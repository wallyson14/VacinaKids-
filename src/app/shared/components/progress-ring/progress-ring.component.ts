import { Component, Input } from '@angular/core';

/**
 * Indicador visual circular (anel de progresso) construído em SVG.
 * Usado para representar a cobertura vacinal (%) de uma criança.
 */
@Component({
  selector: 'vk-progress-ring',
  standalone: true,
  template: `
    <div class="ring" [style.width.px]="size" [style.height.px]="size">
      <svg [attr.width]="size" [attr.height]="size" [attr.viewBox]="viewBox">
        <circle
          class="ring__track"
          [attr.cx]="center"
          [attr.cy]="center"
          [attr.r]="radius"
          [attr.stroke-width]="stroke"
          fill="none"
        />
        <circle
          class="ring__value"
          [attr.cx]="center"
          [attr.cy]="center"
          [attr.r]="radius"
          [attr.stroke-width]="stroke"
          [attr.stroke]="strokeColor"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="dashOffset"
          stroke-linecap="round"
          fill="none"
          [attr.transform]="'rotate(-90 ' + center + ' ' + center + ')'"
        />
      </svg>
      <div class="ring__label">
        <strong>{{ value }}%</strong>
        @if (caption) {
          <span>{{ caption }}</span>
        }
      </div>
    </div>
  `,
  styleUrl: './progress-ring.component.scss',
})
export class ProgressRingComponent {
  @Input() value = 0; // 0..100
  @Input() size = 96;
  @Input() stroke = 9;
  @Input() caption?: string;

  get center(): number {
    return this.size / 2;
  }
  get radius(): number {
    return this.center - this.stroke;
  }
  get circumference(): number {
    return 2 * Math.PI * this.radius;
  }
  get dashOffset(): number {
    const clamped = Math.max(0, Math.min(100, this.value));
    return this.circumference * (1 - clamped / 100);
  }
  get viewBox(): string {
    return `0 0 ${this.size} ${this.size}`;
  }

  /** Cor do anel segue a faixa de cobertura (verde / amarelo / laranja). */
  get strokeColor(): string {
    if (this.value >= 100) return '#abc270';
    if (this.value >= 60) return '#fec868';
    return '#fda769';
  }
}
