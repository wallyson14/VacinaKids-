import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { map } from 'rxjs';
import { CampaignService } from '../../core/services/campaign.service';
import { CampaignCardComponent } from '../../shared/components/campaign-card/campaign-card.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

/** Lista de campanhas de vacinação (ativas e encerradas). Cenário 3. */
@Component({
  selector: 'app-campaigns',
  standalone: true,
  imports: [
    AsyncPipe,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonContent,
    IonIcon,
    CampaignCardComponent,
    EmptyStateComponent,
  ],
  templateUrl: './campaigns.page.html',
})
export class CampaignsPage {
  private readonly campaignService = inject(CampaignService);

  readonly active$ = this.campaignService.activeCampaigns$;
  readonly past$ = this.campaignService.campaigns$.pipe(
    map((list) => list.filter((c) => !c.isActive())),
  );
}
