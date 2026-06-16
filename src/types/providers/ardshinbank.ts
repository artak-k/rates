export interface ArdshinBankCurrencyRate {
  type: string;
  buy: string;
  sell: string;
  cb?: string;
}

export interface ArdshinBankGoldCashRate {
  quantity: string; // "1 gram gold"
  rate: string; // "90000"
}

export interface ArdshinBankGoldNonCashRate {
  type: string; // XAU
  buy: string;
  sell: string;
  cb?: string;
}

export interface ArdshinBankCurrencies {
  cash: ArdshinBankCurrencyRate[];
  no_cash: ArdshinBankCurrencyRate[];
}

export interface ArdshinBankGoldRates {
  cash: ArdshinBankGoldCashRate[];
  no_cash: ArdshinBankGoldNonCashRate[];
}

export interface ArdshinBankApiResponse {
  data: {
    currencies: ArdshinBankCurrencies;
    gold: ArdshinBankGoldRates;
  };
  updatedAt: string;
}
