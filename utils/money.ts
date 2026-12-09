import { MONEY_DECIMALS } from './config';

export function formatMoney(amount: number, decimals: number = MONEY_DECIMALS): string {
  const factor = Math.pow(10, decimals);
  const rounded = Math.round((amount + Number.EPSILON) * factor) / factor;
  return rounded.toFixed(decimals);
}
