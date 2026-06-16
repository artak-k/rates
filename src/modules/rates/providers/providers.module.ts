import { Module } from '@nestjs/common';
import { BankProviderFactory } from './bank-provider.factory';
import { ArdshinBankModule } from './ardshinbank';
import { InecobankModule } from './inecobank';
import { ConverseBankModule } from './conversebank';
import { FastbankModule } from './fastbank';
import { ArmSwissBankModule } from './armswissbank';

@Module({
  imports: [
    ArdshinBankModule,
    InecobankModule,
    ConverseBankModule,
    FastbankModule,
    ArmSwissBankModule,
  ],
  providers: [BankProviderFactory],
  exports: [BankProviderFactory],
})
export class ProvidersModule {}
