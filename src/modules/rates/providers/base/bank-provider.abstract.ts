import { BankProviderIds } from 'src/enums';
import { NormalizedBankRates } from 'src/types';
import { BankProvider } from './bank-provider.interface';

export abstract class AbstractBankProvider implements BankProvider {
  abstract getId(): BankProviderIds;
  abstract getName(): string;
  abstract fetchRates(): Promise<NormalizedBankRates>;

  protected now(): string {
    return new Date().toISOString();
  }
}
