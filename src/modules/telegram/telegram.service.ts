import { Injectable } from '@nestjs/common';
import { InjectBot } from 'nestjs-telegraf';
import { Telegraf } from 'telegraf';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TelegramService {
  private readonly channel: string;
  private readonly adminId: string;

  constructor(
    @InjectBot() private readonly bot: Telegraf,
    private readonly configService: ConfigService,
  ) {
    this.channel = this.configService.getOrThrow('CHANNEL_USERNAME');
    this.adminId = this.configService.getOrThrow('ADMIN_ID');
  }

  async postToChannel(text: string) {
    return this.bot.telegram.sendMessage(this.channel, text, {
      parse_mode: 'HTML',
    });
  }

  async notifyToAdmin(text: string) {
    return this.bot.telegram.sendMessage(this.adminId, text, {
      parse_mode: 'HTML',
    });
  }
}
