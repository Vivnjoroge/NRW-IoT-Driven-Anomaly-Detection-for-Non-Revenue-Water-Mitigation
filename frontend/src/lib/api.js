/**
 * api.js — thin fetch helpers for the NRW simulation backend.
 *
 * All REST calls hit http://localhost:8000 by default.
 * Override via VITE_API_BASE_URL in your .env file.
 *
 * WebSocket base is derived automatically (ws:// vs wss://).
 */

export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export const WS_URL = BASE_URL.replace(/^http/, "ws");

// ── REST helpers ────────────────────────────────────────────────────────────

/**
 * Fetch the current snapshot of all sensor nodes.
 * @returns {Promise<{nodes: Array}>}
 */
export async function fetchSensors() {
  const res = await fetch(`${BASE_URL}/api/sensors`);
  if (!res.ok) throw new Error(`GET /api/sensors → ${res.status}`);
  return res.json();
}

/**
 * Fetch the latest alerts (up to 10).
 * @returns {Promise<{alerts: Array}>}
 */
export async function fetchAlerts() {
  const res = await fetch(`${BASE_URL}/api/alerts`);
  if (!res.ok) throw new Error(`GET /api/alerts → ${res.status}`);
  return res.json();
}

/**
 * Fetch the last 20 network flow history entries.
 * @returns {Promise<{history: Array}>}
 */
export async function fetchHistory() {
  const res = await fetch(`${BASE_URL}/api/history`);
  if (!res.ok) throw new Error(`GET /api/history → ${res.status}`);
  return res.json();
}

/**
 * Fetch sparkline arrays for KPI cards.
 * @returns {Promise<{sparklines: object}>}
 */
export async function fetchSparklines() {
  const res = await fetch(`${BASE_URL}/api/sparklines`);
  if (!res.ok) throw new Error(`GET /api/sparklines → ${res.status}`);
  return res.json();
}

/**
 * Inject a simulated trunk-pipe leak event into the backend.
 * The resulting alert will arrive via the WebSocket stream within one tick.
 * @param {object} [opts]
 * @param {string} [opts.node_id]
 * @param {string} [opts.location]
 * @param {number} [opts.flow_in]
 * @param {number} [opts.flow_out]
 * @returns {Promise<{status: string, alert: object}>}
 */
export async function simulateLeak(opts = {}) {
  const res = await fetch(`${BASE_URL}/api/simulate-leak`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(opts),
  });
  if (!res.ok) throw new Error(`POST /api/simulate-leak → ${res.status}`);
  return res.json();
}
