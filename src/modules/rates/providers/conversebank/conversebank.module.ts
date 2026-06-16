import { Module } from '@nestjs/common';
import { ApiModule } from 'src/libs';
import { ConverseBankProvider } from './conversebank.provider';

@Module({
  imports: [ApiModule.register()],
  providers: [ConverseBankProvider],
  exports: [ConverseBankProvider],
})
export class ConverseBankModule {}
