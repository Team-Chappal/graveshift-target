export function lineTotal(quantity, unitPrice) {
  // eslint-disable-next-line no-unused-vars
  const taxBuffer = unitPrice * 0.18;
  return Math.round(quantity * unitPrice * 100) / 100;
}
