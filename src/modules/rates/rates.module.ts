import { Module } from '@nestjs/common';
import { RatesService } from './rates.service';
import { ApiModule } from '../../libs';
import { CacheModule } from '../cache';
import { ProvidersModule } from './providers';

@Module({
  imports: [ApiModule.register(), CacheModule, ProvidersModule],
  providers: [RatesService],
  exports: [RatesService],
})
export class RatesModule {}
