"""
Sales analytics service layer.

Encapsulates all data loading and aggregation logic behind a single
class so that the DataFrame is loaded once, cached in memory, and
every query method operates on the same immutable snapshot.
"""

from pathlib import Path

import pandas as pd

from schemas import (
    CityRevenue,
    MonthlySales,
    PaymentMethod,
    ProductRevenue,
    StatsResponse,
)


class SalesService:
    """Provides aggregated views over the supermarket sales dataset.

    Attributes:
        _df: The raw DataFrame loaded at construction time.
    """

    def __init__(self, csv_path: Path) -> None:
        """Load and prepare the dataset.

        Args:
            csv_path: Absolute or relative path to the CSV file.

        Raises:
            FileNotFoundError: If the CSV file does not exist.
            ValueError: If the CSV is empty or missing required columns.
        """
        if not csv_path.exists():
            raise FileNotFoundError(f"Dataset not found: {csv_path}")

        self._df: pd.DataFrame = pd.read_csv(csv_path)

        if self._df.empty:
            raise ValueError("Dataset is empty.")

        required_columns = {"Sales", "Rating", "City", "Product line", "Payment", "Date", "Invoice ID", "Branch"}
        missing = required_columns - set(self._df.columns)
        if missing:
            raise ValueError(f"Dataset is missing required columns: {missing}")

        self._df["Date"] = pd.to_datetime(self._df["Date"])

    # ── Aggregate queries ────────────────────────────────────────

    def get_stats(self) -> StatsResponse:
        """Return high-level KPIs across the entire dataset."""
        df = self._df
        return StatsResponse(
            total_revenue=round(float(df["Sales"].sum()), 2),
            total_orders=len(df),
            avg_order=round(float(df["Sales"].mean()), 2),
            avg_rating=round(float(df["Rating"].mean()), 1),
            top_city=df.groupby("City")["Sales"].sum().idxmax(),
            top_product=df.groupby("Product line")["Sales"].sum().idxmax(),
        )

    def get_monthly_sales(self) -> list[MonthlySales]:
        """Return revenue and order counts grouped by calendar month."""
        df = self._df
        monthly = (
            df.groupby(df["Date"].dt.to_period("M"))
            .agg(revenue=("Sales", "sum"), orders=("Invoice ID", "count"))
            .reset_index()
        )
        monthly["date"] = monthly["Date"].astype(str)
        monthly["revenue"] = monthly["revenue"].round(2)

        return [
            MonthlySales(date=row["date"], revenue=row["revenue"], orders=row["orders"])
            for _, row in monthly.iterrows()
        ]

    def get_top_products(self) -> list[ProductRevenue]:
        """Return product lines ranked by total revenue (descending)."""
        top = (
            self._df.groupby("Product line")["Sales"]
            .sum()
            .sort_values(ascending=False)
            .reset_index()
        )
        top = top.rename(columns={"Product line": "product", "Sales": "revenue"})
        top["revenue"] = top["revenue"].round(2)

        return [
            ProductRevenue(product=row["product"], revenue=row["revenue"])
            for _, row in top.iterrows()
        ]

    def get_sales_by_city(self) -> list[CityRevenue]:
        """Return revenue and order counts grouped by city and branch."""
        by_city = (
            self._df.groupby(["City", "Branch"])
            .agg(revenue=("Sales", "sum"), orders=("Invoice ID", "count"))
            .reset_index()
        )
        by_city["revenue"] = by_city["revenue"].round(2)

        return [
            CityRevenue(City=row["City"], Branch=row["Branch"], revenue=row["revenue"], orders=row["orders"])
            for _, row in by_city.iterrows()
        ]

    def get_payment_breakdown(self) -> list[PaymentMethod]:
        """Return revenue totals grouped by payment method."""
        pay = (
            self._df.groupby("Payment")["Sales"]
            .sum()
            .reset_index()
        )
        pay = pay.rename(columns={"Payment": "method", "Sales": "revenue"})
        pay["revenue"] = pay["revenue"].round(2)

        return [
            PaymentMethod(method=row["method"], revenue=row["revenue"])
            for _, row in pay.iterrows()
        ]
