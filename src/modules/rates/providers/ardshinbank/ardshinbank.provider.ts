import { Injectable } from '@nestjs/common';
import { AbstractBankProvider } from '../base';
import { ApiService } from 'src/libs';
import {
  NormalizedBankRates,
  NormalizedGoldRate,
  NormalizedRate,
} from 'src/types';
import {
  CurrencyCode,
  RateType,
  GoldRateType,
  GoldUnit,
  BankProviderIds,
  BankProviderNames,
} from 'src/enums';
import { toNumber } from 'src/utils';
import { ArdshinBankApiResponse, ArdshinBankCurrencyRate } from 'src/types';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ArdshinBankProvider extends AbstractBankProvider {
  readonly providerId = BankProviderIds.ARDSHINBANK;
  private readonly apiUrl: string;
  constructor(
    private readonly apiService: ApiService,
    private readonly configService: ConfigService,
  ) {
    super();
    this.apiUrl = this.configService.getOrThrow('ARDSHINBANK_API_URL');
  }
  getId() {
    return this.providerId;
  }

  getName() {
    return BankProviderNames[this.providerId];
  }

  async fetchRates(): Promise<NormalizedBankRates> {
    const response: ArdshinBankApiResponse = await this.apiService.get(
      this.apiUrl,
    );
    const { currencies, gold } = response.data;
    const { updatedAt } = response;

    return {
      bankId: this.getId(),
      bankName: this.getName(),
      rates: this.normalizeCurrencies(currencies),
      goldRates: this.normalizeGold(gold),
      updatedAt,
    };
  }

  private normalizeCurrencies(
    currencies: ArdshinBankApiResponse['data']['currencies'],
  ): NormalizedRate[] {
    const allowed = new Set<CurrencyCode>([
      CurrencyCode.USD,
      CurrencyCode.EUR,
      CurrencyCode.RUB,
    ]);

    const result: NormalizedRate[] = [];

    const process = (items: ArdshinBankCurrencyRate[], type: RateType) => {
      for (const item of items) {
        if (!allowed.has(item.type as CurrencyCode)) {
          if (item.type === 'RUR') {
            item.type = CurrencyCode.RUB;
          } else {
            continue;
          }
        }

        result.push({
          currency: item.type as CurrencyCode,
          type,
          buy: toNumber(item.buy),
          sell: toNumber(item.sell),
        });
      }
    };

    process(currencies.cash, RateType.CASH);
    process(currencies.no_cash, RateType.NON_CASH);

    return result;
  }

  private normalizeGold(
    gold: ArdshinBankApiResponse['data']['gold'],
  ): NormalizedGoldRate[] {
    const result: NormalizedGoldRate[] = [];

    for (const item of gold.cash) {
      const quantity = Number(item.quantity.split(' ')[0]);

      result.push({
        unit: GoldUnit.GRAM,
        quantity,
        type: GoldRateType.CASH,
        buy: null,
        sell: toNumber(item.rate),
      });
    }

    for (const item of gold.no_cash) {
      result.push({
        unit: GoldUnit.XAU,
        type: GoldRateType.NON_CASH,
        buy: toNumber(item.buy),
        sell: toNumber(item.sell),
      });
    }

    return result;
  }
}
