import test from "node:test";
import assert from "node:assert/strict";
import { applyDiscount, loyaltyRate } from "../src/discount.js";

test("loyalty rate tiers", () => {
  assert.equal(loyaltyRate(1), 0);
  assert.equal(loyaltyRate(3), 0.1);
  assert.equal(loyaltyRate(6), 0.15);
});

test.skip("applies a ten percent discount to a 100 invoice", () => {
  assert.equal(applyDiscount(100, 0.1), 90);
});
