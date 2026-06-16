import { Module } from '@nestjs/common';
import { AppConfigModule } from './modules/config';
import { TelegramModule } from './modules/telegram';
import { CacheModule } from './modules/cache';
import { PostingModule } from './modules/posting';
import { ApiModule } from './libs/api/api.module';

@Module({
  imports: [
    ApiModule.register(),
    AppConfigModule,
    TelegramModule,
    PostingModule,
    CacheModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
