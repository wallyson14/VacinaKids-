import { Injectable, inject } from '@angular/core';
import { RepositoryFactory } from '../repositories/repository.factory';
import { Repository } from '../repositories/repository';
import { VaccineData, ScheduleEntryData } from '../models/vaccine.model';
import { CampaignData } from '../models/campaign.model';
import { ChildData } from '../models/child.model';
import { VaccinationRecordData } from '../models/vaccination-record.model';
import {
  VACCINE_CATALOG,
  VACCINE_SCHEDULE,
} from '../data/vaccine-calendar';
import { SEED_CAMPAIGNS, SEED_CHILDREN } from '../data/seed-data';
import { DateUtil } from '../utils/date.util';

/**
 * Popula as coleções na primeira execução, de forma idempotente
 * (só insere quando a coleção está vazia). Roda no APP_INITIALIZER.
 */
@Injectable({ providedIn: 'root' })
export class SeedService {
  private readonly factory = inject(RepositoryFactory);

  async seed(): Promise<void> {
    await Promise.all([
      this.seedCatalog(),
      this.seedSchedule(),
      this.seedCampaigns(),
    ]);
    await this.seedFamily();
  }

  private async seedCatalog(): Promise<void> {
    const repo = this.factory.create<VaccineData>('vaccines');
    if (await repo.isEmpty()) {
      await repo.bulkAdd(VACCINE_CATALOG);
    }
  }

  private async seedSchedule(): Promise<void> {
    const repo = this.factory.create<ScheduleEntryData>('schedule');
    if (await repo.isEmpty()) {
      await repo.bulkAdd(VACCINE_SCHEDULE);
    }
  }

  private async seedCampaigns(): Promise<void> {
    const repo = this.factory.create<CampaignData>('campaigns');
    if (await repo.isEmpty()) {
      await repo.bulkAdd(SEED_CAMPAIGNS);
    }
  }

  /** Cria as crianças e seus históricos de doses aplicadas. */
  private async seedFamily(): Promise<void> {
    const childRepo = this.factory.create<ChildData>('children');
    const recordRepo = this.factory.create<VaccinationRecordData>('records');
    if (!(await childRepo.isEmpty())) return;

    const scheduleById = new Map(VACCINE_SCHEDULE.map((e) => [e.id, e]));

    for (const seed of SEED_CHILDREN) {
      const childId = await childRepo.add(seed.data);
      const records: VaccinationRecordData[] = seed.appliedEntryIds
        .map((entryId) => scheduleById.get(entryId))
        .filter((e): e is ScheduleEntryData => !!e)
        .map((entry) => ({
          childId,
          scheduleEntryId: entry.id,
          vaccineId: entry.vaccineId,
          appliedDate: DateUtil.toIso(
            DateUtil.addMonths(seed.data.birthDate, entry.recommendedAgeMonths),
          ),
          location: 'UBS Vila Esperança',
        }));
      await recordRepo.bulkAdd(records);
    }
  }
}
