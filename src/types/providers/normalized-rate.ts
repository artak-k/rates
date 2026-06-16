import {
  BankProviderIds,
  CurrencyCode,
  GoldRateType,
  GoldUnit,
  RateType,
} from 'src/enums';

export interface NormalizedRate {
  currency: CurrencyCode;
  type: RateType;
  buy: number | null;
  sell: number | null;
}

export interface NormalizedGoldRate {
  unit: GoldUnit;
  quantity?: number; // e.g. 1, 5, 10, 20 (optional)
  type: GoldRateType;
  buy: number | null;
  sell: number | null;
}

export interface NormalizedBankRates {
  bankId: BankProviderIds;
  bankName: string;
  rates: NormalizedRate[];
  goldRates?: NormalizedGoldRate[];
  updatedAt: string;
}
