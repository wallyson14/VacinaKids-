import { Component, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import { Campaign } from '../../../core/models/campaign.model';
import { DateUtil } from '../../../core/utils/date.util';

/** Cartão de campanha de vacinação, com destaque de cor e vigência. */
@Component({
  selector: 'vk-campaign-card',
  standalone: true,
  imports: [IonIcon],
  templateUrl: './campaign-card.component.html',
  styleUrl: './campaign-card.component.scss',
})
export class CampaignCardComponent {
  @Input({ required: true }) campaign!: Campaign;

  get active(): boolean {
    return this.campaign.isActive();
  }

  get period(): string {
    return `${DateUtil.formatBr(this.campaign.startDate)} – ${DateUtil.formatBr(
      this.campaign.endDate,
    )}`;
  }

  get daysRemaining(): number {
    return this.campaign.daysRemaining();
  }
}
