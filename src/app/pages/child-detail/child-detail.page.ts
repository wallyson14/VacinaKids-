import { Component, inject, signal } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonButton,
  IonContent,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  AlertController,
  ToastController,
} from '@ionic/angular/standalone';
import { combineLatest, map } from 'rxjs';
import { DashboardFacade } from '../../core/services/dashboard.facade';
import { ChildService } from '../../core/services/child.service';
import { VaccinationService } from '../../core/services/vaccination.service';
import { CampaignService } from '../../core/services/campaign.service';
import { DoseStatusItem } from '../../core/models/immunization.model';
import { VaccinationRecord } from '../../core/models/vaccination-record.model';
import { CHILD_STATUS_META } from '../../core/models/enums';
import { DateUtil } from '../../core/utils/date.util';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { ProgressRingComponent } from '../../shared/components/progress-ring/progress-ring.component';
import { DoseItemComponent } from '../../shared/components/dose-item/dose-item.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { CampaignCardComponent } from '../../shared/components/campaign-card/campaign-card.component';

type Segment = 'pendentes' | 'historico' | 'calendario';

/**
 * Situação vacinal individual de uma criança.
 * Cobre os cenários 1 (o que falta x o que foi feito), 2 (pendências
 * atrasadas em destaque) e 4 (cada criança isolada por rota/id).
 */
@Component({
  selector: 'app-child-detail',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonButton,
    IonContent,
    IonIcon,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    StatusBadgeComponent,
    ProgressRingComponent,
    DoseItemComponent,
    EmptyStateComponent,
    CampaignCardComponent,
  ],
  templateUrl: './child-detail.page.html',
  styleUrl: './child-detail.page.scss',
})
export class ChildDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly facade = inject(DashboardFacade);
  private readonly childService = inject(ChildService);
  private readonly vaccinationService = inject(VaccinationService);
  private readonly campaignService = inject(CampaignService);
  private readonly alertCtrl = inject(AlertController);
  private readonly toastCtrl = inject(ToastController);

  readonly childId = this.route.snapshot.paramMap.get('id') ?? '';
  readonly statusMeta = CHILD_STATUS_META;
  readonly segment = signal<Segment>('pendentes');

  readonly overview$ = this.facade.overviewForChild(this.childId);

  /** Campanhas ativas pertinentes à idade/vacinas da criança. */
  readonly campaigns$ = combineLatest([
    this.campaignService.activeCampaigns$,
    this.overview$,
  ]).pipe(
    map(([campaigns, overview]) => {
      if (!overview) return [];
      const pendingVaccineIds = new Set(
        overview.summary.pending.map((d) => d.vaccine.id),
      );
      // Mostra campanhas gerais (sem vacina) ou ligadas a uma pendência.
      return campaigns.filter(
        (c) => !c.vaccineId || pendingVaccineIds.has(c.vaccineId),
      );
    }),
  );

  setSegment(value: string | number | undefined): void {
    this.segment.set((value as Segment) ?? 'pendentes');
  }

  /** Registra a aplicação de uma dose (pergunta data e local). */
  async onApply(dose: DoseStatusItem): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Registrar aplicação',
      subHeader: `${dose.vaccine.name} — ${dose.entry.doseLabel}`,
      inputs: [
        {
          name: 'date',
          type: 'date',
          value: DateUtil.toIso(DateUtil.today()),
        },
        { name: 'location', type: 'text', placeholder: 'Local (opcional)' },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Confirmar',
          handler: (data) => {
            this.saveRecord(dose, data.date, data.location);
          },
        },
      ],
    });
    await alert.present();
  }

  /** Remove o registro de uma dose aplicada (com confirmação). */
  async onUndo(dose: DoseStatusItem): Promise<void> {
    if (!dose.record?.id) return;
    const alert = await this.alertCtrl.create({
      header: 'Desfazer registro?',
      message: `A dose "${dose.vaccine.name} — ${dose.entry.doseLabel}" voltará a constar como pendente.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Desfazer',
          role: 'destructive',
          handler: async () => {
            await this.vaccinationService.remove(dose.record!.id!);
            this.notify('Registro desfeito.');
          },
        },
      ],
    });
    await alert.present();
  }

  private async saveRecord(
    dose: DoseStatusItem,
    date: string,
    location?: string,
  ): Promise<void> {
    const record = new VaccinationRecord({
      childId: this.childId,
      scheduleEntryId: dose.entry.id,
      vaccineId: dose.vaccine.id,
      appliedDate: date || DateUtil.toIso(DateUtil.today()),
      location: location?.trim() || undefined,
    });
    await this.vaccinationService.register(record);
    this.notify('Dose registrada com sucesso! 💚');
  }

  private async notify(message: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'bottom',
      color: 'dark',
    });
    await toast.present();
  }

  async confirmDelete(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Remover criança?',
      message: 'Todos os registros vinculados serão perdidos.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Remover',
          role: 'destructive',
          handler: async () => {
            await this.childService.remove(this.childId);
            await this.router.navigate(['/criancas']);
          },
        },
      ],
    });
    await alert.present();
  }
}
