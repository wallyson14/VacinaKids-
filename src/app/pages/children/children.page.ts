import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonIcon,
  IonFab,
  IonFabButton,
  IonButton,
} from '@ionic/angular/standalone';
import { DashboardFacade } from '../../core/services/dashboard.facade';
import { CampaignService } from '../../core/services/campaign.service';
import { ChildCardComponent } from '../../shared/components/child-card/child-card.component';
import { CampaignCardComponent } from '../../shared/components/campaign-card/campaign-card.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

/**
 * Dashboard inicial: visão geral da família com indicadores agregados,
 * cards individuais por criança e atalho para as campanhas ativas.
 * Atende ao cenário 4 (vários filhos acompanhados separadamente).
 */
@Component({
  selector: 'app-children',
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
    IonIcon,
    IonFab,
    IonFabButton,
    IonButton,
    ChildCardComponent,
    CampaignCardComponent,
    EmptyStateComponent,
  ],
  templateUrl: './children.page.html',
  styleUrl: './children.page.scss',
})
export class ChildrenPage {
  private readonly facade = inject(DashboardFacade);
  private readonly campaignService = inject(CampaignService);

  readonly overviews$ = this.facade.overviews$;
  readonly stats$ = this.facade.familyStats$;
  readonly activeCampaigns$ = this.campaignService.activeCampaigns$;
}
