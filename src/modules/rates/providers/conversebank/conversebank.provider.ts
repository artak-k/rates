import { Injectable } from '@nestjs/common';
import { AbstractBankProvider } from '../base';
import {
  BankProviderIds,
  BankProviderNames,
  CurrencyCode,
  GoldRateType,
  GoldUnit,
  RateType,
} from 'src/enums';
import {
  NormalizedBankRates,
  NormalizedGoldRate,
  NormalizedRate,
} from 'src/types';
import { ConverseBankRateItem, ConverseBankResponse } from 'src/types';
import { ApiService } from 'src/libs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ConverseBankProvider extends AbstractBankProvider {
  providerId = BankProviderIds.CONVERSEBANK;
  private readonly apiUrl: string;

  constructor(
    private readonly apiService: ApiService,
    private readonly configService: ConfigService,
  ) {
    super();
    this.apiUrl = this.configService.getOrThrow('CONVERSEBANK_API_URL');
  }

  getId(): BankProviderIds {
    return this.providerId;
  }

  getName(): string {
    return BankProviderNames[this.providerId];
  }

  async fetchRates(): Promise<NormalizedBankRates> {
    const response: ConverseBankResponse = await this.apiService.get(
      this.apiUrl,
    );

    return {
      bankId: this.getId(),
      bankName: this.getName(),
      rates: [
        ...this.mapRates(response.Cash),
        ...this.mapRates(response['Non Cash']),
        // ...this.mapRates(response.Card),
      ],
      goldRates: this.mapGoldRates(response.Metal),
      updatedAt: new Date().toISOString(),
    };
  }

  private mapRateType(type: ConverseBankRateItem['type']): RateType {
    switch (type) {
      case 'Cash':
        return RateType.CASH;
      case 'Non Cash':
        return RateType.NON_CASH;
      // case 'Card':
      //   return RateType.CARD;
      default:
        throw new Error(`Unsupported rate type: ${type}`);
    }
  }

  private mapRates(items?: ConverseBankRateItem[]): NormalizedRate[] {
    if (!items) return [];

    return items
      .filter((item) => item.currency?.iso)
      .map((item) => ({
        currency: item.currency!.iso as CurrencyCode,
        type: this.mapRateType(item.type),
        buy: item.buy ?? null,
        sell: item.sell ?? null,
      }));
  }

  private mapGoldRates(items?: ConverseBankRateItem[]): NormalizedGoldRate[] {
    if (!items) return [];

    return items.map((item) => ({
      unit: GoldUnit.XAU,
      type: GoldRateType.CASH,
      buy: item.buy ?? null,
      sell: item.sell ?? null,
    }));
  }
}
