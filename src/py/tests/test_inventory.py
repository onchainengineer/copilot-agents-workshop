"""Tests for app.inventory."""

import pytest

from app.inventory import InsufficientStockError, Warehouse


def test_receive_then_available() -> None:
    warehouse = Warehouse()

    warehouse.receive("SKU-1", 10)

    assert warehouse.available("SKU-1") == 10


def test_available_is_zero_for_unknown_sku() -> None:
    assert Warehouse().available("does-not-exist") == 0


def test_reserve_reduces_stock() -> None:
    warehouse = Warehouse()
    warehouse.receive("SKU-1", 10)

    warehouse.reserve("SKU-1", 4)

    assert warehouse.available("SKU-1") == 6


def test_reserve_beyond_stock_raises() -> None:
    warehouse = Warehouse()
    warehouse.receive("SKU-1", 3)

    with pytest.raises(InsufficientStockError):
        warehouse.reserve("SKU-1", 5)


@pytest.mark.parametrize("quantity", [0, -1])
def test_non_positive_quantities_are_rejected(quantity: int) -> None:
    warehouse = Warehouse()

    with pytest.raises(ValueError):
        warehouse.receive("SKU-1", quantity)
    with pytest.raises(ValueError):
        warehouse.reserve("SKU-1", quantity)
