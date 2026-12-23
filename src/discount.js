export function applyDiscount(price, rate) {
  if (!Number.isFinite(price) || !Number.isFinite(rate)) {
    throw new TypeError("price and rate must be numbers");
  }
  if (rate < 0 || rate > 1) {
    throw new RangeError("rate must be between 0 and 1");
  }
  return Math.round(price * (1 + rate));
}

export function loyaltyRate(years) {
  if (years >= 5) return 0.15;
  if (years >= 2) return 0.1;
  return 0;
}
