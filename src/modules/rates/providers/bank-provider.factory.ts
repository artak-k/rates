import { Injectable } from '@nestjs/common';
import { BankProvider } from './base/bank-provider.interface';
import { BankProviderIds } from 'src/enums';
import { ConverseBankProvider } from './conversebank';
import { ArdshinBankProvider } from './ardshinbank';
import { InecobankProvider } from './inecobank';
import { FastBankProvider } from './fastbank';
import { ArmSwissBankProvider } from './armswissbank';

@Injectable()
export class BankProviderFactory {
  private readonly providers: Map<BankProviderIds, BankProvider>;

  constructor(
    ardshinProvider: ArdshinBankProvider,
    inecoProvider: InecobankProvider,
    converseProvider: ConverseBankProvider,
    fastProvider: FastBankProvider,
    armsBankProvider: ArmSwissBankProvider,
  ) {
    this.providers = new Map<BankProviderIds, BankProvider>([
      [ardshinProvider.getId(), ardshinProvider],
      [inecoProvider.getId(), inecoProvider],
      [converseProvider.getId(), converseProvider],
      [fastProvider.getId(), fastProvider],
      [armsBankProvider.getId(), armsBankProvider],
    ]);
  }

  get(bankId: BankProviderIds): BankProvider {
    const provider = this.providers.get(bankId);
    if (!provider) {
      throw new Error(`Unknown bank provider: ${bankId}`);
    }

    return provider;
  }

  getAll(): BankProvider[] {
    return [...this.providers.values()];
  }
}
