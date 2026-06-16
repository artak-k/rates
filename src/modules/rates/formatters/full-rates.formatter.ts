import { GoldUnit, RateType } from 'src/enums';
import { NormalizedBankRates, NormalizedRate } from 'src/types';
import { formatTime } from './time.formatter';

export function formatFullRates(response: NormalizedBankRates): string {
  const lines: string[] = [];

  lines.push(`🏦 ${response.bankName}`);
  lines.push('');

  const grouped = groupByCurrency(response.rates);

  for (const [currency, rates] of grouped.entries()) {
    lines.push(`💱 ${currency}`);

    for (const rate of rates) {
      lines.push(`${rateLabel(rate.type)}: ${formatPair(rate.buy, rate.sell)}`);
    }

    lines.push('');
  }

  if (response.goldRates?.length) {
    lines.push('🥇 Gold');
    lines.push('');

    for (const gold of response.goldRates) {
      const label =
        gold.unit === GoldUnit.XAU ? 'XAU' : `${gold.quantity} ${gold.unit}`;

      lines.push(`${label} (${gold.type}): ${formatPair(gold.buy, gold.sell)}`);
    }
  }

  lines.push('');
  lines.push(`🕒 Updated: ${formatTime(response.updatedAt)}`);

  return lines.join('\n');
}

function groupByCurrency(rates: NormalizedRate[]) {
  const map = new Map<string, NormalizedRate[]>();

  for (const rate of rates) {
    if (!map.has(rate.currency)) {
      map.set(rate.currency, []);
    }
    map.get(rate.currency)!.push(rate);
  }

  return map;
}

function rateLabel(type: RateType): string {
  switch (type) {
    case RateType.CASH:
      return '💰 Cash';
    case RateType.NON_CASH:
      return '🏦 Non-cash';
    case RateType.CARD:
      return '💳 Card';
    case RateType.CB:
      return '🏛 CB';
    default:
      return type;
  }
}

function formatPair(buy: number | null, sell: number | null): string {
  return `${buy ?? '–'} / ${sell ?? '–'}`;
}
