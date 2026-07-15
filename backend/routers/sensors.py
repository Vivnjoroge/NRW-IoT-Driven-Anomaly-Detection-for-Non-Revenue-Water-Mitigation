"""
routers/sensors.py — REST endpoints for the NRW simulation backend.

GET  /api/sensors       → current node snapshot
GET  /api/alerts        → last 10 alerts
GET  /api/history       → last 20 network flow points
GET  /api/sparklines    → sparkline arrays for KPI cards
POST /api/simulate-leak → inject a manual trunk-burst alert
"""

from datetime import datetime, timezone
from fastapi import APIRouter
from pydantic import BaseModel
import time

import simulator

router = APIRouter(prefix="/api", tags=["sensors"])


# ── GET /api/sensors ───────────────────────────────────────────────────────────
@router.get("/sensors")
async def get_sensors():
    return {"nodes": simulator.nodes}


# ── GET /api/alerts ────────────────────────────────────────────────────────────
@router.get("/alerts")
async def get_alerts():
    return {"alerts": simulator.alerts[:10]}


# ── GET /api/history ───────────────────────────────────────────────────────────
@router.get("/history")
async def get_history():
    return {"history": simulator.history}


# ── GET /api/sparklines ────────────────────────────────────────────────────────
@router.get("/sparklines")
async def get_sparklines():
    return {"sparklines": simulator.sparklines}


# ── POST /api/simulate-leak ────────────────────────────────────────────────────
class LeakRequest(BaseModel):
    node_id: str = "JUNCTION-W02"
    location: str = "Westlands Industrial Zone"
    flow_in: float = 120.5
    flow_out: float = 25.0

@router.post("/simulate-leak")
async def simulate_leak(body: LeakRequest = LeakRequest()):
    alert = {
        "id":        f"manual-leak-{int(time.time() * 1000)}",
        "title":     "Simulated Trunk Burst",
        "details":   f"Junction {body.node_id} • {body.location}",
        "stats":     f"Input: {body.flow_in} m³/h • Output: {body.flow_out} m³/h",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "severity":  "high",
    }
    simulator.alerts.insert(0, alert)
    if len(simulator.alerts) > simulator.MAX_ALERTS:
        simulator.alerts.pop()
    return {"status": "ok", "alert": alert}
