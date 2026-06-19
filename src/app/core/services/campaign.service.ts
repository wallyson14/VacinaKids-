import { Injectable, inject } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import { Campaign, CampaignData } from '../models/campaign.model';
import { Repository } from '../repositories/repository';
import { RepositoryFactory } from '../repositories/repository.factory';
import { DateUtil } from '../utils/date.util';

@Injectable({ providedIn: 'root' })
export class CampaignService {
  private readonly repo: Repository<CampaignData> =
    inject(RepositoryFactory).create<CampaignData>('campaigns');

  readonly campaigns$: Observable<Campaign[]> = this.repo.list().pipe(
    map((items) =>
      items
        .map(Campaign.fromData)
        .sort((a, b) => a.endDate.localeCompare(b.endDate)),
    ),
    shareReplay(1),
  );

  /** Apenas campanhas vigentes na data atual. */
  readonly activeCampaigns$: Observable<Campaign[]> = this.campaigns$.pipe(
    map((list) => list.filter((c) => c.isActive(DateUtil.today()))),
  );

  getById(id: string): Observable<Campaign | undefined> {
    return this.campaigns$.pipe(map((list) => list.find((c) => c.id === id)));
  }
}
