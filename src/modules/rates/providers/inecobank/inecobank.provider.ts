import { Injectable } from '@nestjs/common';
import { AbstractBankProvider } from '../base';
import { ApiService } from 'src/libs';
import { InecobankApiResponse, InecobankCurrencyRate } from 'src/types';
import {
  NormalizedBankRates,
  NormalizedGoldRate,
  NormalizedRate,
} from 'src/types';
import {
  RateType,
  GoldRateType,
  GoldUnit,
  CurrencyCode,
  BankProviderIds,
  BankProviderNames,
} from 'src/enums';
import { toNumber } from 'src/utils';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class InecobankProvider extends AbstractBankProvider {
  readonly providerId = BankProviderIds.INECOBANK;
  private readonly apiUrl: string;
  constructor(
    private readonly apiService: ApiService,
    private readonly configService: ConfigService,
  ) {
    super();
    this.apiUrl = this.configService.getOrThrow('INECOBANK_API_URL');
  }

  getId() {
    return this.providerId;
  }

  getName() {
    return BankProviderNames[this.providerId];
  }

  async fetchRates(): Promise<NormalizedBankRates> {
    const response: InecobankApiResponse = await this.apiService.get(
      this.apiUrl,
    );

    if (!response.success) {
      throw new Error('Failed to fetch rates from Inecobank');
    }

    return {
      bankId: this.getId(),
      bankName: this.getName(),
      rates: this.normalizeRates(response.items),
      goldRates: this.normalizeGold(response.items),
      updatedAt: new Date().toISOString(),
    };
  }

  private normalizeRates(items: InecobankCurrencyRate[]): NormalizedRate[] {
    return items
      .filter((item) => item.code !== 'XAU')
      .flatMap((item) => [
        {
          currency: item.code as CurrencyCode,
          type: RateType.CASH,
          buy: toNumber(item.cash.buy),
          sell: toNumber(item.cash.sell),
        },
        {
          currency: item.code as CurrencyCode,
          type: RateType.NON_CASH,
          buy: toNumber(item.cashless.buy),
          sell: toNumber(item.cashless.sell),
        },
        {
          currency: item.code as CurrencyCode,
          type: RateType.CB,
          buy: toNumber(item.cb.buy),
          sell: toNumber(item.cb.sell),
        },
      ]);
  }

  private normalizeGold(items: InecobankCurrencyRate[]): NormalizedGoldRate[] {
    const gold = items.find((i) => i.code === 'XAU');
    if (!gold) return [];

    return [
      {
        unit: GoldUnit.XAU,
        type: GoldRateType.CB,
        buy: toNumber(gold.cb.buy),
        sell: toNumber(gold.cb.sell),
      },
    ];
  }
}
