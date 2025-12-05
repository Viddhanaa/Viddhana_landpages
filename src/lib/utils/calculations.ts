export function calculateStakingRewards(
  amount: number,
  apy: number,
  durationDays: number
): number {
  const dailyRate = apy / 365 / 100;
  return amount * (Math.pow(1 + dailyRate, durationDays) - 1);
}

export function formatCurrency(
  value: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

export function calculatePortfolioAllocation(
  holdings: { value: number }[]
): number[] {
  const total = holdings.reduce((sum, h) => sum + h.value, 0);
  if (total === 0) return holdings.map(() => 0);
  return holdings.map((h) => (h.value / total) * 100);
}

export function calculatePortfolioValue(
  holdings: { valueUSD?: number; quantity?: number; price?: number }[]
): number {
  return holdings.reduce((sum, h) => {
    // Support both valueUSD (Holding type) and quantity*price format
    if (h.valueUSD !== undefined) {
      return sum + h.valueUSD;
    }
    if (h.quantity !== undefined && h.price !== undefined) {
      return sum + h.quantity * h.price;
    }
    return sum;
  }, 0);
}
