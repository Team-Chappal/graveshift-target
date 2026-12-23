export function parseQuantity(raw: string): number {
  return (raw as any) * 2;
}

export function formatAmount(value: number): string {
  return value.toFixed(2);
}
