import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonSearchbar,
  IonIcon,
  IonRippleEffect,
} from '@ionic/angular/standalone';
import { combineLatest, map } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';
import { VaccineService } from '../../core/services/vaccine.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

/** Catálogo de vacinas do calendário, pesquisável. */
@Component({
  selector: 'app-vaccines',
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonContent,
    IonSearchbar,
    IonIcon,
    IonRippleEffect,
    EmptyStateComponent,
  ],
  templateUrl: './vaccines.page.html',
  styleUrl: './vaccines.page.scss',
})
export class VaccinesPage {
  private readonly vaccineService = inject(VaccineService);
  readonly term = signal('');

  /** Vacinas filtradas pelo termo de busca (nome ou doença). */
  readonly vaccines$ = combineLatest([
    this.vaccineService.vaccines$,
    toObservable(this.term),
  ]).pipe(
    map(([vaccines, term]) => {
      const q = term.trim().toLowerCase();
      const sorted = [...vaccines].sort((a, b) => a.name.localeCompare(b.name));
      if (!q) return sorted;
      return sorted.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.protectsAgainst.some((d) => d.toLowerCase().includes(q)),
      );
    }),
  );

  onSearch(value: string | null | undefined): void {
    this.term.set(value ?? '');
  }
}
