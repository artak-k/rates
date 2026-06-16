import { Module } from '@nestjs/common';
import { ArmSwissBankProvider } from './armswissbank.provider';
import { ApiModule } from 'src/libs';

@Module({
  imports: [ApiModule.register()],
  providers: [ArmSwissBankProvider],
  exports: [ArmSwissBankProvider],
})
export class ArmSwissBankModule {}
