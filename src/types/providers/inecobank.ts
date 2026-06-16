export type InecobankRateBlock = {
  buy: string | null;
  sell: string | null;
};
export interface InecobankCurrencyRate {
  code: string;
  cash: InecobankRateBlock;
  cashless: InecobankRateBlock;
  online: InecobankRateBlock;
  cb: InecobankRateBlock;
  card: InecobankRateBlock;
}
export interface InecobankApiResponse {
  success: boolean;
  items: InecobankCurrencyRate[];
}
