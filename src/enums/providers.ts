export enum BankProviderIds {
  ARDSHINBANK = 'ardshinBank',
  INECOBANK = 'inecoBank',
  CONVERSEBANK = 'converseBank',
  FASTBANK = 'fastBank',
  ARMSWISSBANK = 'armswissBank',
}

export const BankProviderNames: Record<BankProviderIds, string> = {
  [BankProviderIds.ARDSHINBANK]: 'Ardshin Bank',
  [BankProviderIds.INECOBANK]: 'Inecobank',
  [BankProviderIds.CONVERSEBANK]: 'Converse Bank',
  [BankProviderIds.FASTBANK]: 'Fast Bank',
  [BankProviderIds.ARMSWISSBANK]: 'Armswiss Bank',
};

export enum CurrencyCode {
  USD = 'USD',
  EUR = 'EUR',
  RUB = 'RUB',
  GBP = 'GBP',
  CHF = 'CHF',
}

export enum RateType {
  CASH = 'cash',
  NON_CASH = 'non_cash',
  ONLINE = 'online',
  CARD = 'card',
  CB = 'cb',
}

export enum GoldUnit {
  GRAM = 'gram',
  XAU = 'XAU',
}

export enum GoldRateType {
  CASH = 'cash',
  NON_CASH = 'non_cash',
  CB = 'cb',
}
