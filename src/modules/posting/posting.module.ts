import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { PostingService } from './posting.service';
import { TelegramModule } from '../telegram';
import { CacheModule } from '../cache';
import { RatesModule } from '../rates';

@Module({
  imports: [ScheduleModule.forRoot(), TelegramModule, CacheModule, RatesModule],
  providers: [PostingService],
})
export class PostingModule {}
