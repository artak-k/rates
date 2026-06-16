export interface FastBankRateItem {
  Buy: number;
  Sale: number;
  Id: string; // currency code (USD, EUR, ...)
  PayType: number; //  0 = non-cash, 1 = cash, 5 = card, 6 = transfer
  PrevSale: number;
  SortId: number;
  Unit: number;
}

export interface FastBankResponse {
  Rates: FastBankRateItem[];
  ResultCode: number;
  ResultMessage: string;
}

export type FastBankGroupedRates = {
  nonCash?: FastBankRateItem[];
  cash?: FastBankRateItem[];
  card?: FastBankRateItem[];
};
