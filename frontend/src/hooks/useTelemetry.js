/**
 * useTelemetry.js — React hook that consumes the NRW Phase-1 backend.
 *
 * Connection strategy:
 *   1. On mount, perform a REST GET /api/sensors to hydrate immediately.
 *   2. Open a WebSocket to /ws/stream — live frames arrive every ~3 s.
 *   3. If the backend is unreachable, fall back to the local mock simulator
 *      so the dashboard UI never goes blank.
 *
 * Return shape is identical to the old useMockTelemetry so no other
 * component needs changing:
 *   { nodes, alerts, history, sparklines, backendStatus }
 *
 * backendStatus: 'connecting' | 'live' | 'fallback'
 */

import { useState, useEffect, useRef, useCallback } from "react";
import { WS_URL, fetchSensors } from "../lib/api";
import { INITIAL_NODES, generateTelemetry } from "../data/mockData";

// ── Fallback (local mock) ────────────────────────────────────────────────────
const FALLBACK_ALERTS = [
  {
    id: "initial-1",
    title: "High Water Loss Detected",
    details: "Junction JUNCTION-L04 • Lang'ata Reservoir",
    stats: "Input: 198.6 m³/h • Output: 69.3 m³/h",
    timestamp: new Date().toISOString(),
    severity: "high",
  },
  {
    id: "initial-2",
    title: "Abnormal Flow Variation",
    details: "Junction JUNCTION-K03 • Kasarani",
    stats: "Flow variation exceeds threshold (15%)",
    timestamp: new Date().toISOString(),
    severity: "medium",
  },
];

const SPARKLINE_LEN = 10;

function buildSparklines(nodes) {
  const totalIn  = nodes.reduce((a, n) => a + n.flow_in, 0);
  const totalOut = nodes.reduce((a, n) => a + n.flow_out, 0);
  const loss = totalIn - totalOut;
  return {
    input:  Array(SPARKLINE_LEN).fill(totalIn),
    output: Array(SPARKLINE_LEN).fill(totalOut),
    loss:   Array(SPARKLINE_LEN).fill(loss),
    kes:    Array(SPARKLINE_LEN).fill(loss * 200),
  };
}

// ── Hook ─────────────────────────────────────────────────────────────────────
export const useTelemetry = (fallbackInterval = 3000) => {
  const [nodes,     setNodes]     = useState(INITIAL_NODES);
  const [alerts,    setAlerts]    = useState(FALLBACK_ALERTS);
  const [history,   setHistory]   = useState([]);
  const [sparklines,setSparklines]= useState(buildSparklines(INITIAL_NODES));
  const [backendStatus, setBackendStatus] = useState("connecting");

  const wsRef       = useRef(null);
  const fallbackRef = useRef(null);
  const retryRef    = useRef(null);

  // ── Apply a telemetry snapshot from the backend ──────────────────────────
  const applySnapshot = useCallback((data) => {
    if (data.nodes     && data.nodes.length)     setNodes(data.nodes);
    if (data.alerts    && data.alerts.length)    setAlerts(data.alerts);
    if (data.history   && data.history.length)   setHistory(data.history);
    if (data.sparklines)                         setSparklines(data.sparklines);
  }, []);

  // ── Local mock ticker (used only when backend is unreachable) ────────────
  const startFallback = useCallback(() => {
    if (fallbackRef.current) return; // already running
    setBackendStatus("fallback");

    fallbackRef.current = setInterval(() => {
      setNodes(current => {
        const next = generateTelemetry(current);

        // Generate alerts from critical nodes
        const critical = next.filter(n => n.status === "critical");
        if (critical.length) {
          const newAlerts = critical.map((n, i) => ({
            id:        `${n.id}-${Date.now()}-${i}`,
            title:     "Critical Flow Drop",
            details:   `${n.id} • ${n.location}`,
            stats:     `Input: ${n.flow_in} m³/h • Output: ${n.flow_out} m³/h`,
            timestamp: new Date().toISOString(),
            severity:  "high",
          }));
          setAlerts(prev => [...newAlerts, ...prev].slice(0, 10));
        }

        // Sparklines + history
        const totalIn  = next.reduce((a, n) => a + n.flow_in,  0);
        const totalOut = next.reduce((a, n) => a + n.flow_out, 0);
        const loss     = totalIn - totalOut;
        const kes      = loss * 200;

        setSparklines(prev => ({
          input:  [...prev.input.slice(1),  totalIn],
          output: [...prev.output.slice(1), totalOut],
          loss:   [...prev.loss.slice(1),   loss],
          kes:    [...prev.kes.slice(1),    kes],
        }));

        const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        setHistory(prev => [...prev, { timestamp: ts, total_in: totalIn, total_out: totalOut, loss }].slice(-20));

        return next;
      });
    }, fallbackInterval);
  }, [fallbackInterval]);

  const stopFallback = useCallback(() => {
    if (fallbackRef.current) {
      clearInterval(fallbackRef.current);
      fallbackRef.current = null;
    }
  }, []);

  // ── WebSocket connection ──────────────────────────────────────────────────
  const connectWS = useCallback(() => {
    // Prevent duplicate sockets
    if (wsRef.current && wsRef.current.readyState < 2) return;

    const ws = new WebSocket(`${WS_URL}/ws/stream`);
    wsRef.current = ws;

    ws.onopen = () => {
      setBackendStatus("live");
      stopFallback(); // stop mock ticker if it was running
      if (retryRef.current) {
        clearTimeout(retryRef.current);
        retryRef.current = null;
      }
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "telemetry") applySnapshot(data);
      } catch (_) {}
    };

    ws.onerror = () => {
      // Will also fire onclose
    };

    ws.onclose = () => {
      // Backend went away — switch to fallback and retry in 5 s
      if (backendStatus !== "fallback") startFallback();
      retryRef.current = setTimeout(connectWS, 5000);
    };
  }, [applySnapshot, stopFallback, startFallback, backendStatus]);

  // ── Mount: try REST first, then open WS ──────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const { nodes: initial } = await fetchSensors();
        if (!cancelled && initial?.length) setNodes(initial);
      } catch (_) {
        // REST failed — WS will also fail → fallback will kick in
      }
      if (!cancelled) connectWS();
    })();

    return () => {
      cancelled = true;
      if (wsRef.current)   wsRef.current.close();
      if (retryRef.current) clearTimeout(retryRef.current);
      stopFallback();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { nodes, alerts, history, sparklines, backendStatus };
};

// Backwards-compatible alias so Dashboard.jsx only needs a single import change
export const useMockTelemetry = useTelemetry;
