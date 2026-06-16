import { Module } from '@nestjs/common';
import { ArdshinBankProvider } from './ardshinbank.provider';
import { ApiModule } from 'src/libs';

@Module({
  imports: [ApiModule.register()],
  providers: [ArdshinBankProvider],
  exports: [ArdshinBankProvider],
})
export class ArdshinBankModule {}
