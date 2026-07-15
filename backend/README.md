# Project NRW — Phase 1 Simulation Backend

FastAPI server that simulates IoT flow-sensor telemetry for the NRW dashboard.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check |
| GET | `/api/sensors` | Current node snapshot |
| GET | `/api/alerts` | Last 10 anomaly alerts |
| GET | `/api/history` | Last 20 network flow history entries |
| GET | `/api/sparklines` | Sparkline arrays for KPI cards |
| POST | `/api/simulate-leak` | Inject a manual trunk-burst alert |
| WS | `/ws/stream` | Live telemetry stream (pushes every 3 s) |
| GET | `/docs` | Swagger UI |

## Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Frontend integration

The frontend `useTelemetry.js` hook connects to:
- `GET http://localhost:8000/api/sensors` on mount (initial hydration)
- `WS  ws://localhost:8000/ws/stream` for live updates

Override the base URL with the `VITE_API_BASE_URL` env var in `frontend/.env`.

## Phase 2 (when hardware arrives)

Add an ingestion endpoint:
```
POST /api/ingest
Body: { node_id, flow_in, flow_out, timestamp }
```
The WebSocket broadcaster and anomaly logic already live in `simulator.py` — just swap the simulated values for real ones.
