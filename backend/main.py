"""
Application entry point.

Creates the FastAPI application, configures CORS middleware,
loads the dataset into a shared service instance, and registers
all API routes.

Usage:
    uvicorn main:app --reload
"""

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import ALLOWED_ORIGINS, API_DESCRIPTION, API_TITLE, API_VERSION, DATA_FILE
from routes import router
from services import SalesService

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application startup and shutdown lifecycle.

    Loads the dataset once at startup and stores the service
    instance on ``app.state`` so it is accessible from every route.
    """
    logger.info("Loading dataset from %s", DATA_FILE)
    app.state.sales_service = SalesService(DATA_FILE)
    logger.info("Dataset loaded — %d records", len(app.state.sales_service._df))
    yield
    logger.info("Application shutting down")


app = FastAPI(
    title=API_TITLE,
    description=API_DESCRIPTION,
    version=API_VERSION,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)