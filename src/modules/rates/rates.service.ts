import { Injectable, Logger } from '@nestjs/common';
import { BankProviderFactory } from './providers';
import { CacheService } from '../cache';
import { NormalizedBankRates } from 'src/types';
import { BankProviderIds } from 'src/enums';

@Injectable()
export class RatesService {
  private readonly logger = new Logger(RatesService.name);
  private readonly TTL = 300; // 5 minutes

  constructor(
    private readonly factory: BankProviderFactory,
    private readonly cache: CacheService,
  ) {}

  async getRates(providerId: BankProviderIds): Promise<NormalizedBankRates> {
    const data = await this.factory.get(providerId).fetchRates();

    return data;
  }

  async collectAll(): Promise<NormalizedBankRates[]> {
    const providers = this.factory.getAll();

    const results = await Promise.all(
      providers.map(async (provider) => {
        const cacheKey = `rates:${provider.getId()}`;

        const cached = await this.cache.get(cacheKey);
        if (cached) return JSON.parse(cached) as NormalizedBankRates;

        const data = await provider.fetchRates();
        await this.cache.set(cacheKey, JSON.stringify(data), { ttl: this.TTL });

        return data;
      }),
    );

    return results;
  }
}
