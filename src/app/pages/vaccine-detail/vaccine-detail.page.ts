import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { VaccineService } from '../../core/services/vaccine.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

/** Ficha informativa de uma vacina + suas doses no calendário. */
@Component({
  selector: 'app-vaccine-detail',
  standalone: true,
  imports: [
    AsyncPipe,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonIcon,
    EmptyStateComponent,
  ],
  templateUrl: './vaccine-detail.page.html',
  styleUrl: './vaccine-detail.page.scss',
})
export class VaccineDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly vaccineService = inject(VaccineService);

  readonly id = this.route.snapshot.paramMap.get('id') ?? '';
  readonly detail$ = this.vaccineService.detail(this.id);

  /** Converte meses em rótulo de idade legível. */
  ageLabel(months: number): string {
    if (months === 0) return 'Ao nascer';
    if (months < 12) return `${months} meses`;
    const years = months / 12;
    return Number.isInteger(years)
      ? `${years} ano${years > 1 ? 's' : ''}`
      : `${months} meses`;
  }
}
