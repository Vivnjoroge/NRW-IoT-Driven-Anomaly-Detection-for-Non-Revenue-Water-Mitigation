"""
main.py — FastAPI application entry point for Project NRW Phase-1 backend.

Run with:
    uvicorn main:app --reload --host 0.0.0.0 --port 8000

API surface:
    REST  GET  /api/sensors
    REST  GET  /api/alerts
    REST  GET  /api/history
    REST  GET  /api/sparklines
    REST  POST /api/simulate-leak
    WS        /ws/stream
    Docs      /docs   (Swagger UI)
    Docs      /redoc
"""

import asyncio
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import sensors as sensors_router
from routers import ws as ws_router
import simulator


# ── Lifespan: start background ticker ─────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(simulator.simulation_ticker())
    yield
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        pass


# ── App ────────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="Project NRW — Simulation Backend",
    description="Phase-1 REST + WebSocket API that simulates IoT flow sensor telemetry "
                "for the NRW Anomaly Detection dashboard.",
    version="1.0.0",
    lifespan=lifespan,
)

# Allow the Vite dev server (port 5173) and any localhost origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sensors_router.router)
app.include_router(ws_router.router)


@app.get("/", tags=["root"])
async def root():
    return {
        "project": "Project NRW — IoT-Driven Anomaly Detection",
        "phase": "Phase 1 — Simulation Backend",
        "status": "running",
        "docs": "/docs",
    }
