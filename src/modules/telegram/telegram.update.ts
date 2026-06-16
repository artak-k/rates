import { Update, Ctx, Action, Start, Command, Message } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { RatesService, formatFullRates } from '../rates';
import { BankProviderIds } from 'src/enums';
import { ConfigService } from '@nestjs/config';

@Update()
export class TelegramUpdate {
  private readonly adminId: string;
  constructor(
    private readonly ratesService: RatesService,
    private readonly configService: ConfigService,
  ) {
    this.adminId = this.configService.getOrThrow('ADMIN_ID');
  }

  @Action(/rates:(.+)/)
  async onRatesCallback(@Ctx() ctx: Context) {
    const callbackData = ctx.callbackQuery?.['data'] as string;
    if (!callbackData) return;

    const [, bankId] = callbackData.split(':');

    const userId = ctx.from?.id;
    if (!userId) return;

    await ctx.answerCbQuery();

    if (!Object.values(BankProviderIds).includes(bankId as BankProviderIds)) {
      await ctx.answerCbQuery('Unknown bank');
      return;
    }

    const rates = await this.ratesService.getRates(bankId as BankProviderIds);

    await ctx.reply(formatFullRates(rates), { parse_mode: 'HTML' });

    await ctx.answerCbQuery();
  }

  @Start()
  async onStart(@Ctx() ctx: Context, @Message('text') text: string) {
    const [, payload] = text.split(' ');

    if (!payload) {
      await ctx.reply(
        `Welcome 👋\n\nChoose a bank from the channel to view rates. \n${Object.values(
          BankProviderIds,
        )
          .map((id) => '/' + id.toLocaleLowerCase() + '_rates')
          .join('\n')}`,
      );
      return;
    }

    if (payload.startsWith('bank_')) {
      const bankId = payload.replace('bank_', '') as BankProviderIds;
      await this.sendBankRates(ctx, bankId);
    }
  }

  @Command('fastbank_rates')
  async fastbank(@Ctx() ctx: Context) {
    await this.sendBankRates(ctx, BankProviderIds.FASTBANK);
  }

  @Command('ardshinbank_rates')
  async ardshinBank(@Ctx() ctx: Context) {
    await this.sendBankRates(ctx, BankProviderIds.ARDSHINBANK);
  }

  @Command('inecobank_rates')
  async inecobank(@Ctx() ctx: Context) {
    await this.sendBankRates(ctx, BankProviderIds.INECOBANK);
  }

  @Command('conversebank_rates')
  async converseBank(@Ctx() ctx: Context) {
    await this.sendBankRates(ctx, BankProviderIds.CONVERSEBANK);
  }

  private async sendBankRates(ctx: Context, bankId: BankProviderIds) {
    const rates = await this.ratesService.getRates(bankId);

    const text = formatFullRates(rates);

    await ctx.reply(text, {
      parse_mode: 'HTML',
    });
  }
}
