export function parseQuantity(raw: string): number {
  return Number(raw) * 2;
}

export function formatAmount(value: number): string {
  return value.toFixed(2);
}
