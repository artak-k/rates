import { Module } from '@nestjs/common';
import { ApiModule } from 'src/libs';
import { FastBankProvider } from './fastbank.provider';

@Module({
  imports: [ApiModule.register()],
  providers: [FastBankProvider],
  exports: [FastBankProvider],
})
export class FastbankModule {}
