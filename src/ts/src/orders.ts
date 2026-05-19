// A tiny order-pricing module. It exists so the workshop's TypeScript
// path-scoped instructions and the agent demos have a real, typed file to
// operate on. Keep it small and correct.

export interface LineItem {
  readonly sku: string;
  readonly unitPriceCents: number;
  readonly quantity: number;
}

export type PricingResult =
  | { readonly ok: true; readonly totalCents: number }
  | { readonly ok: false; readonly error: string };

/**
 * Compute the total price of an order in cents.
 *
 * Returns a discriminated result rather than throwing, per the TypeScript
 * instructions: predictable failures are values, not exceptions.
 */
export function priceOrder(
  items: readonly LineItem[],
  discountRate = 0,
): PricingResult {
  if (discountRate < 0 || discountRate >= 1) {
    return { ok: false, error: "discountRate must be in [0, 1)" };
  }

  let subtotal = 0;
  for (const item of items) {
    if (item.quantity < 0) {
      return { ok: false, error: `negative quantity for sku ${item.sku}` };
    }
    if (item.unitPriceCents < 0) {
      return { ok: false, error: `negative price for sku ${item.sku}` };
    }
    subtotal += item.unitPriceCents * item.quantity;
  }

  const totalCents = Math.round(subtotal * (1 - discountRate));
  return { ok: true, totalCents };
}
