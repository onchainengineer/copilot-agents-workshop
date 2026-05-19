import { describe, expect, it } from "vitest";
import { priceOrder, type LineItem } from "../src/orders.js";

const item = (over: Partial<LineItem> = {}): LineItem => ({
  sku: "SKU-1",
  unitPriceCents: 1000,
  quantity: 1,
  ...over,
});

describe("priceOrder", () => {
  it("sums line items on the happy path", () => {
    const result = priceOrder([item({ quantity: 2 }), item({ quantity: 3 })]);

    expect(result).toEqual({ ok: true, totalCents: 5000 });
  });

  it("applies a discount rate", () => {
    const result = priceOrder([item({ unitPriceCents: 2000, quantity: 1 })], 0.25);

    expect(result).toEqual({ ok: true, totalCents: 1500 });
  });

  it("returns ok with zero total for an empty order", () => {
    const result = priceOrder([]);

    expect(result).toEqual({ ok: true, totalCents: 0 });
  });

  it("rejects a negative quantity", () => {
    const result = priceOrder([item({ quantity: -1 })]);

    expect(result.ok).toBe(false);
  });

  it("rejects an out-of-range discount", () => {
    const result = priceOrder([item()], 1);

    expect(result.ok).toBe(false);
  });
});
