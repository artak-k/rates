import { Module } from '@nestjs/common';
import { InecobankProvider } from './inecobank.provider';
import { ApiModule } from 'src/libs';

@Module({
  imports: [ApiModule.register()],
  providers: [InecobankProvider],
  exports: [InecobankProvider],
})
export class InecobankModule {}
