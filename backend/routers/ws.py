"""
routers/ws.py — WebSocket endpoint that streams telemetry snapshots.

WS /ws/stream → sends JSON frame every TICK_INTERVAL seconds to all clients.

Connection lifecycle:
  1. Client connects → gets the current snapshot immediately.
  2. Background ticker calls broadcast() → pushes next snapshot.
  3. Client disconnects → cleaned up silently.
"""

import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect

import simulator

router = APIRouter(tags=["websocket"])

# Active connections
_connections: set[WebSocket] = set()


async def _broadcast(snapshot: dict) -> None:
    """Called by simulator.simulation_ticker for every tick."""
    dead = set()
    for ws in list(_connections):
        try:
            await ws.send_json(snapshot)
        except Exception:
            dead.add(ws)
    _connections.difference_update(dead)


# Register the broadcast callback once (module load time)
simulator.register_broadcast(_broadcast)


@router.websocket("/ws/stream")
async def websocket_stream(websocket: WebSocket):
    await websocket.accept()
    _connections.add(websocket)

    # Send the current state immediately on connect
    await websocket.send_json({
        "type":      "telemetry",
        "nodes":     simulator.nodes,
        "alerts":    simulator.alerts[:10],
        "history":   simulator.history,
        "sparklines": simulator.sparklines,
    })

    try:
        # Keep alive — we don't receive data from clients, just hold the socket open
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        pass
    finally:
        _connections.discard(websocket)
