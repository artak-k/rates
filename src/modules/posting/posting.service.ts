import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';
import { TelegramService } from '../telegram';
import { CacheService } from '../cache';
import { RatesService } from '../rates';
import { NormalizedBankRates } from 'src/types';
import { formatDailyPreview } from '../rates';
import { CurrencyCode } from 'src/enums';

@Injectable()
export class PostingService {
  private static timeZone: string;
  private readonly botUsername: string;
  private readonly logger = new Logger(PostingService.name);
  private readonly enabledCurrencies = [
    CurrencyCode.RUB,
    CurrencyCode.USD,
    CurrencyCode.EUR,
  ];
  constructor(
    private readonly telegramService: TelegramService,
    private readonly cacheService: CacheService,
    private readonly configService: ConfigService,
    private readonly ratesService: RatesService,
  ) {
    PostingService.timeZone =
      this.configService.getOrThrow<string>('TIME_ZONE');
    this.botUsername = this.configService.getOrThrow('BOT_USERNAME');
  }

  @Cron(CronExpression.EVERY_DAY_AT_3PM, { timeZone: PostingService.timeZone })
  // @Cron(CronExpression.EVERY_10_SECONDS, { timeZone: PostingService.timeZone })
  async handleDailyPost() {
    const todayKey = `posted:${new Date().toISOString().slice(0, 10)}`;

    const alreadyPosted = await this.cacheService.get(todayKey);
    if (alreadyPosted) {
      this.logger.warn('Post already sent today, skipping.');
      return;
    }

    let message = '🏦 <b>Armenian Banks Exchange Rates</b>';
    message += '\n\n';
    const bankResponses: NormalizedBankRates[] =
      await this.ratesService.collectAll();

    for (const response of bankResponses) {
      message += formatDailyPreview(
        this.botUsername,
        this.enabledCurrencies,
        response,
      );
      message += '\n\n';
    }

    await this.telegramService.postToChannel(message);
    await this.cacheService.set(todayKey, '1', { ttl: 24 * 60 * 60 });

    this.logger.log('Daily rates posted successfully.');
  }
}
