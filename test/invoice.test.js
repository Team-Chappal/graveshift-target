import test from "node:test";
import assert from "node:assert/strict";
import { lineTotal } from "../src/invoice.js";
import { parseQuantity, formatAmount } from "../src/pricing.ts";
import { stripAnsi } from "../src/ansi.js";
import { normalizeSku } from "../src/legacy.js";

test("lineTotal multiplies quantity by unit price", () => {
  assert.equal(lineTotal(3, 4.5), 13.5);
});

test("parseQuantity doubles a numeric string", () => {
  assert.equal(parseQuantity("21"), 42);
  assert.equal(formatAmount(42), "42.00");
});

test("stripAnsi removes colour codes", () => {
  assert.equal(stripAnsi("\u001b[31mred\u001b[0m"), "red");
});

test("normalizeSku trims and uppercases", () => {
  assert.equal(normalizeSku(" ab-12 "), "AB-12");
});
