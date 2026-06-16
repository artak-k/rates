import { Injectable } from '@nestjs/common';
import { AbstractBankProvider } from '../base';
import {
  BankProviderIds,
  BankProviderNames,
  CurrencyCode,
  RateType,
} from 'src/enums';
import {
  NormalizedBankRates,
  NormalizedGoldRate,
  NormalizedRate,
} from 'src/types';
import { ApiService } from 'src/libs';
import {
  FastBankGroupedRates,
  FastBankResponse,
} from 'src/types/providers/fastbank';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class FastBankProvider extends AbstractBankProvider {
  providerId = BankProviderIds.FASTBANK;
  private readonly apiUrl: string;
  private readonly payTypes = {
    nonCash: 0,
    cash: 1,
    card: 5,
  };

  constructor(
    private readonly apiService: ApiService,
    private readonly configService: ConfigService,
  ) {
    super();
    this.apiUrl = this.configService.getOrThrow('FASTBANK_API_URL');
  }

  getId(): BankProviderIds {
    return this.providerId;
  }

  getName(): string {
    return BankProviderNames[this.providerId];
  }

  async fetchRates(): Promise<NormalizedBankRates> {
    const errors: string[] = [];
    const result: FastBankGroupedRates = {};

    for (const payType in this.payTypes) {
      const response: FastBankResponse = await this.apiService.get(
        this.apiUrl + this.payTypes[payType],
      );

      if (response.ResultCode !== 233) {
        errors.push(`${payType} ${response.ResultMessage}`);
        continue;
      }

      result[payType as keyof FastBankGroupedRates] = response.Rates;
    }

    if (errors.length) {
      throw new Error(errors.join(', '));
    }

    return {
      bankId: this.getId(),
      bankName: this.getName(),
      rates: this.normalizeRates(result),
      goldRates: this.normalizeGoldRates(result),
      updatedAt: new Date().toISOString(),
    };
  }

  private normalizeRates(grouped: FastBankGroupedRates): NormalizedRate[] {
    const result: NormalizedRate[] = [];

    for (const group of Object.values(grouped)) {
      if (!group) continue;

      for (const rate of group) {
        result.push({
          currency: rate.Id as CurrencyCode,
          type: this.mapPayTypeToRateType(rate.PayType),
          buy: rate.Buy ?? null,
          sell: rate.Sale ?? null,
        });
      }
    }

    return result;
  }

  private mapPayTypeToRateType(payType: number): RateType {
    switch (payType) {
      case 0:
        return RateType.NON_CASH;
      case 1:
        return RateType.CASH;
      case 5:
        return RateType.CARD;
      default:
        throw new Error(`Unsupported PayType: ${payType}`);
    }
  }
  private normalizeGoldRates(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    grouped?: FastBankGroupedRates,
  ): NormalizedGoldRate[] {
    return [];
  }
}
