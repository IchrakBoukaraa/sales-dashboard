"""
API route definitions.

Each endpoint is a thin adapter that delegates to the SalesService
and declares its response model for automatic OpenAPI documentation.
"""

from fastapi import APIRouter, Request

from schemas import (
    CityRevenue,
    MonthlySales,
    PaymentMethod,
    ProductRevenue,
    StatsResponse,
)

router = APIRouter(prefix="/api", tags=["Sales Analytics"])


@router.get(
    "/stats",
    response_model=StatsResponse,
    summary="Get overall KPIs",
    description="Returns aggregate statistics including total revenue, order count, average rating, top city, and top product line.",
)
def get_stats(request: Request) -> StatsResponse:
    """Return high-level dashboard KPIs."""
    return request.app.state.sales_service.get_stats()


@router.get(
    "/sales",
    response_model=list[MonthlySales],
    summary="Get monthly sales",
    description="Returns revenue and order counts aggregated by calendar month.",
)
def get_sales(request: Request) -> list[MonthlySales]:
    """Return monthly sales breakdown."""
    return request.app.state.sales_service.get_monthly_sales()


@router.get(
    "/top-products",
    response_model=list[ProductRevenue],
    summary="Get top products",
    description="Returns product lines ranked by total revenue in descending order.",
)
def get_top_products(request: Request) -> list[ProductRevenue]:
    """Return product lines ranked by revenue."""
    return request.app.state.sales_service.get_top_products()


@router.get(
    "/cities",
    response_model=list[CityRevenue],
    summary="Get sales by city",
    description="Returns revenue and order counts grouped by city and branch.",
)
def get_cities(request: Request) -> list[CityRevenue]:
    """Return city/branch revenue breakdown."""
    return request.app.state.sales_service.get_sales_by_city()


@router.get(
    "/payments",
    response_model=list[PaymentMethod],
    summary="Get payment breakdown",
    description="Returns revenue totals grouped by payment method.",
)
def get_payments(request: Request) -> list[PaymentMethod]:
    """Return payment method revenue breakdown."""
    return request.app.state.sales_service.get_payment_breakdown()
