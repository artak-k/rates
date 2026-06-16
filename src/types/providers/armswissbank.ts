export interface LmasbrateItem {
  ISO: string;
  BID: string;
  OFFER: string;
  BID_cash: string;
  OFFER_cash: string;
  inserttime: string;
}

export interface LmgoldRateItem {
  weight: string;
  offer: string;
  inserttime: string;
}

export interface ArmSwissResponse {
  lmasbrate: LmasbrateItem[];
  lmgoldRate: LmgoldRateItem[];
}
