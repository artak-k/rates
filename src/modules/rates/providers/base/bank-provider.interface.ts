import { BankProviderIds } from 'src/enums';
import { NormalizedBankRates } from 'src/types';

export interface BankProvider {
  getId(): BankProviderIds;
  getName(): string;
  fetchRates(): Promise<NormalizedBankRates>;
}
