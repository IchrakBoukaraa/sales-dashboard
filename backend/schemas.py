"""
Pydantic response schemas.

Defines typed, validated data contracts for every API endpoint.
FastAPI uses these to auto-generate OpenAPI documentation and
to serialize responses consistently.
"""

from pydantic import BaseModel, Field


class StatsResponse(BaseModel):
    """Aggregate KPIs for the entire dataset."""

    total_revenue: float = Field(..., description="Sum of all sales")
    total_orders: int = Field(..., description="Total number of invoices")
    avg_order: float = Field(..., description="Average sale per invoice")
    avg_rating: float = Field(..., description="Mean customer rating (1–10)")
    top_city: str = Field(..., description="City with the highest total revenue")
    top_product: str = Field(..., description="Product line with the highest total revenue")


class MonthlySales(BaseModel):
    """Revenue and order count for a single month."""

    date: str = Field(..., description="Month period label (e.g. '2019-01')")
    revenue: float = Field(..., description="Total revenue for the month")
    orders: int = Field(..., description="Number of orders for the month")


class ProductRevenue(BaseModel):
    """Revenue breakdown for a single product line."""

    product: str = Field(..., description="Product line name")
    revenue: float = Field(..., description="Total revenue for the product line")


class CityRevenue(BaseModel):
    """Revenue and orders grouped by city and branch."""

    City: str = Field(..., description="City name")
    Branch: str = Field(..., description="Branch identifier (A, B, or C)")
    revenue: float = Field(..., description="Total revenue for city-branch pair")
    orders: int = Field(..., description="Number of orders for city-branch pair")


class PaymentMethod(BaseModel):
    """Revenue breakdown for a single payment method."""

    method: str = Field(..., description="Payment method name")
    revenue: float = Field(..., description="Total revenue for the payment method")
