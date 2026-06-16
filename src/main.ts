import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TelegramService } from './modules/telegram';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const telegram = app.get(TelegramService);
  await telegram.notifyToAdmin('✅ Bot is alive');

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap().catch(console.error);
