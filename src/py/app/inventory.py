"""A tiny in-memory inventory module.

It exists so the workshop's Python path-scoped instructions and the agent
demos have a real, typed module to operate on. Keep it small and correct.
"""

from __future__ import annotations

from dataclasses import dataclass, field


class InsufficientStockError(Exception):
    """Raised when a reservation exceeds the available quantity."""


@dataclass
class Warehouse:
    """Tracks on-hand stock per SKU."""

    _stock: dict[str, int] = field(default_factory=dict)

    def receive(self, sku: str, quantity: int) -> None:
        """Add `quantity` units of `sku` to stock."""
        if quantity <= 0:
            raise ValueError("quantity must be positive")
        self._stock[sku] = self._stock.get(sku, 0) + quantity

    def available(self, sku: str) -> int:
        """Return the on-hand quantity for `sku` (0 if unknown)."""
        return self._stock.get(sku, 0)

    def reserve(self, sku: str, quantity: int) -> None:
        """Remove `quantity` units of `sku` from stock.

        Raises:
            ValueError: if `quantity` is not positive.
            InsufficientStockError: if stock cannot satisfy the request.
        """
        if quantity <= 0:
            raise ValueError("quantity must be positive")
        on_hand = self._stock.get(sku, 0)
        if quantity > on_hand:
            raise InsufficientStockError(
                f"cannot reserve {quantity} of {sku}; only {on_hand} on hand"
            )
        self._stock[sku] = on_hand - quantity
