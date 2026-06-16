export interface ConverseBankCurrency {
  id: number;
  iso: string;
  position: number;
  sign: string | null;
  use_for_loand: number;
  use_for_deposites: number;
  use_for_rates: number;
  status: number | string;
  created_at: string;
  updated_at: string;
}

export interface ConverseBankRateItem {
  buy: number;
  buy_diff: number;
  sell: number;
  sell_diff: number;
  rate_date: string;
  type: 'Cash' | 'Card' | 'Non Cash' | 'Metal';
  iso2: string;
  created_at: string;
  updated_at: string;
  currency: ConverseBankCurrency | null;
}

export interface ConverseBankResponse {
  Card?: ConverseBankRateItem[];
  Cash?: ConverseBankRateItem[];
  'Non Cash'?: ConverseBankRateItem[];
  Metal?: ConverseBankRateItem[];
}
