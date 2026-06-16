import { Injectable } from '@nestjs/common';
import {
  BankProviderIds,
  BankProviderNames,
  CurrencyCode,
  GoldRateType,
  GoldUnit,
  RateType,
} from 'src/enums';
import { AbstractBankProvider } from '../base';
import { ApiService } from 'src/libs';
import { ConfigService } from '@nestjs/config';
import {
  ArmSwissResponse,
  NormalizedBankRates,
  NormalizedGoldRate,
  NormalizedRate,
} from 'src/types';

@Injectable()
export class ArmSwissBankProvider extends AbstractBankProvider {
  readonly providerId = BankProviderIds.ARMSWISSBANK;
  private readonly apiUrl: string;
  constructor(
    private readonly apiService: ApiService,
    private readonly configService: ConfigService,
  ) {
    super();
    this.apiUrl = this.configService.getOrThrow('ARMSWISSBANK_API_URL');
  }

  getId() {
    return this.providerId;
  }

  getName() {
    return BankProviderNames[this.providerId];
  }

  async fetchRates(): Promise<NormalizedBankRates> {
    const response: ArmSwissResponse = await this.apiService.get(this.apiUrl);
    const goldRates: NormalizedGoldRate[] = this.normalizeGold(response);

    const updatedAt = response.lmasbrate?.[0]?.inserttime
      ? new Date(response.lmasbrate[0].inserttime).toISOString()
      : new Date().toISOString();
    return {
      bankId: this.getId(),
      bankName: this.getName(),
      rates: this.normalizeCurrencies(response, goldRates),
      goldRates,
      updatedAt,
    };
  }

  private normalizeGold(response: ArmSwissResponse): NormalizedGoldRate[] {
    const goldRates: NormalizedGoldRate[] = [];

    for (const gold of response.lmgoldRate ?? []) {
      goldRates.push({
        unit: GoldUnit.GRAM,
        quantity: Number(gold.weight),
        type: GoldRateType.CASH,
        buy: null,
        sell: Number(gold.offer),
      });
    }

    return goldRates;
  }
  private normalizeCurrencies(
    response: ArmSwissResponse,
    goldRates: NormalizedGoldRate[],
  ): NormalizedRate[] {
    const rates: NormalizedRate[] = [];
    for (const item of response.lmasbrate) {
      const iso = item.ISO.trim();

      if (iso.includes(' ')) continue;

      const cashBuy = Number(item.BID_cash) || null;
      const cashSell = Number(item.OFFER_cash) || null;
      const nonCashBuy = Number(item.BID) || null;
      const nonCashSell = Number(item.OFFER) || null;

      if (iso === 'XAU') {
        goldRates.push({
          unit: GoldUnit.XAU,
          type: GoldRateType.NON_CASH,
          buy: nonCashBuy,
          sell: nonCashSell,
        });
        continue;
      }

      if (cashBuy || cashSell) {
        rates.push({
          currency: iso as CurrencyCode,
          type: RateType.CASH,
          buy: cashBuy,
          sell: cashSell,
        });
      }

      if (nonCashBuy || nonCashSell) {
        rates.push({
          currency: iso as CurrencyCode,
          type: RateType.NON_CASH,
          buy: nonCashBuy,
          sell: nonCashSell,
        });
      }
    }

    return rates;
  }
}
