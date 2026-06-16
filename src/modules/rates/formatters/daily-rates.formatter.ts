import { BankProviderIds, CurrencyCode, RateType } from 'src/enums';
import { NormalizedBankRates } from 'src/types';

const bankDeepLink = (bankId: BankProviderIds, botUsername: string): string => {
  return `https://t.me/${botUsername}?start=bank_${bankId}`;
};

export const formatDailyPreview = (
  botUsername: string,
  enabledCurrencies: CurrencyCode[],
  response: NormalizedBankRates,
): string => {
  const lines: string[] = [];

  lines.push('________________________');
  lines.push('');
  lines.push(`<b>🏦 ${response.bankName}</b>`);

  for (const enabledCurrency of enabledCurrencies) {
    const cash = response.rates.find(
      (r) => r.currency === enabledCurrency && r.type === RateType.CASH,
    );

    if (!cash) continue;

    const buy = cash.buy ?? '–';
    const sell = cash.sell ?? '–';

    lines.push(`${enabledCurrency}: ${buy} / ${sell}`);
  }

  lines.push(
    `👉  <a href="${bankDeepLink(response.bankId, botUsername)}">View full rates</a>`,
  );

  return lines.join('\n').trim();
};
