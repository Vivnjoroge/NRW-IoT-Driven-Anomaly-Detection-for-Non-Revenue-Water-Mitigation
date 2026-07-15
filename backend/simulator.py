"""
simulator.py — Pure-Python port of mockData.js / generateTelemetry.
Holds shared in-memory state for nodes, alerts, history, and sparklines.
A background asyncio task ticks every TICK_INTERVAL seconds.
"""

import asyncio
import random
import time
from copy import deepcopy
from datetime import datetime, timezone
from typing import Callable

# ── Configuration ──────────────────────────────────────────────────────────────
TICK_INTERVAL: float = 3.0   # seconds between telemetry ticks
ANOMALY_RATE: float  = 0.05  # 5% chance of anomaly per node per tick
LOSS_THRESHOLD: float = 5.0  # % above which status → critical
WARNING_THRESHOLD: float = 3.0  # % above which status → warning

KES_MULTIPLIER: float = 200.0  # KES per m³ lost (placeholder tariff)
MAX_ALERTS: int = 50
MAX_HISTORY: int = 20
SPARKLINE_LEN: int = 10

# ── Initial Nodes ──────────────────────────────────────────────────────────────
INITIAL_NODES: list[dict] = [
    {"id": "JUNCTION-K01", "location": "Kibera Main Supply",       "status": "normal", "flow_in": 45.2,  "flow_out": 44.8},
    {"id": "JUNCTION-W02", "location": "Westlands Industrial Zone","status": "normal", "flow_in": 120.5, "flow_out": 119.2},
    {"id": "JUNCTION-K03", "location": "Kasarani Residential Block","status": "normal", "flow_in": 32.8,  "flow_out": 31.5},
    {"id": "JUNCTION-L04", "location": "Lang'ata Reservoir Hub",   "status": "normal", "flow_in": 540.2, "flow_out": 538.5},
    {"id": "JUNCTION-E05", "location": "Embakasi Pipeline-1",      "status": "normal", "flow_in": 18.4,  "flow_out": 17.9},
    {"id": "JUNCTION-D06", "location": "Dagoretti East Perimeter", "status": "normal", "flow_in": 65.1,  "flow_out": 64.2},
]

# ── Shared State ───────────────────────────────────────────────────────────────
nodes: list[dict] = deepcopy(INITIAL_NODES)

alerts: list[dict] = [
    {
        "id": "initial-1",
        "title": "High Water Loss Detected",
        "details": "Junction JUNCTION-L04 • Lang'ata Reservoir",
        "stats": "Input: 198.6 m³/h • Output: 69.3 m³/h",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "severity": "high",
    },
    {
        "id": "initial-2",
        "title": "Abnormal Flow Variation",
        "details": "Junction JUNCTION-K03 • Kasarani",
        "stats": "Flow variation exceeds threshold (15%)",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "severity": "medium",
    },
]

history: list[dict] = []

sparklines: dict = {
    "input":  [1200.0] * SPARKLINE_LEN,
    "output": [1100.0] * SPARKLINE_LEN,
    "loss":   [100.0]  * SPARKLINE_LEN,
    "kes":    [25000.0]* SPARKLINE_LEN,
}

# Registered WebSocket broadcast callbacks
_broadcast_callbacks: list[Callable] = []


def register_broadcast(callback: Callable) -> None:
    _broadcast_callbacks.append(callback)


def unregister_broadcast(callback: Callable) -> None:
    _broadcast_callbacks.remove(callback)


# ── Simulation Logic ───────────────────────────────────────────────────────────
def _generate_telemetry() -> None:
    """Mutates global `nodes`, `alerts`, `history`, `sparklines` in-place."""
    global nodes, alerts, history, sparklines

    new_nodes = []
    new_alerts = []

    for node in nodes:
        fluctuation = (random.random() - 0.5) * 2
        new_in = max(5.0, node["flow_in"] + fluctuation)

        is_anomaly = random.random() < ANOMALY_RATE
        if is_anomaly:
            new_out = new_in * (0.80 + random.random() * 0.10)  # 10-20% loss
        else:
            new_out = new_in * (0.98 + random.random() * 0.015)  # 0.5-2% loss

        loss_pct = ((new_in - new_out) / new_in) * 100
        if loss_pct > LOSS_THRESHOLD:
            status = "critical"
        elif loss_pct > WARNING_THRESHOLD:
            status = "warning"
        else:
            status = "normal"

        updated_node = {
            **node,
            "flow_in":  round(new_in, 2),
            "flow_out": round(new_out, 2),
            "status":   status,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }
        new_nodes.append(updated_node)

        if status == "critical":
            new_alerts.append({
                "id":        f"{node['id']}-{int(time.time() * 1000)}",
                "title":     "Critical Flow Drop",
                "details":   f"{node['id']} • {node['location']}",
                "stats":     f"Input: {updated_node['flow_in']} m³/h • Output: {updated_node['flow_out']} m³/h",
                "timestamp": datetime.now(timezone.utc).isoformat(),
                "severity":  "high",
            })

    nodes = new_nodes

    # Prepend new alerts, cap at MAX_ALERTS
    if new_alerts:
        alerts = (new_alerts + alerts)[:MAX_ALERTS]

    # Update aggregate metrics
    total_in  = round(sum(n["flow_in"]  for n in nodes), 2)
    total_out = round(sum(n["flow_out"] for n in nodes), 2)
    loss      = round(total_in - total_out, 2)
    kes       = round(loss * KES_MULTIPLIER, 2)

    sparklines = {
        "input":  (sparklines["input"]  + [total_in])  [-SPARKLINE_LEN:],
        "output": (sparklines["output"] + [total_out]) [-SPARKLINE_LEN:],
        "loss":   (sparklines["loss"]   + [loss])      [-SPARKLINE_LEN:],
        "kes":    (sparklines["kes"]    + [kes])        [-SPARKLINE_LEN:],
    }

    timestamp = datetime.now(timezone.utc).strftime("%H:%M")
    history.append({"timestamp": timestamp, "total_in": total_in, "total_out": total_out, "loss": loss})
    if len(history) > MAX_HISTORY:
        history.pop(0)


def _build_snapshot() -> dict:
    return {
        "type":      "telemetry",
        "nodes":     nodes,
        "alerts":    alerts[:10],
        "history":   history,
        "sparklines": sparklines,
    }


# ── Background Ticker ──────────────────────────────────────────────────────────
async def simulation_ticker() -> None:
    """Runs forever. Ticks telemetry and broadcasts to all WS clients."""
    while True:
        await asyncio.sleep(TICK_INTERVAL)
        _generate_telemetry()
        snapshot = _build_snapshot()
        for cb in list(_broadcast_callbacks):
            try:
                await cb(snapshot)
            except Exception:
                pass  # dead connections are cleaned up by ws.py
