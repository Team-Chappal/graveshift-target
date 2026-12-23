export function lineTotal(quantity, unitPrice) {
  return Math.round(quantity * unitPrice * 100) / 100;
}
