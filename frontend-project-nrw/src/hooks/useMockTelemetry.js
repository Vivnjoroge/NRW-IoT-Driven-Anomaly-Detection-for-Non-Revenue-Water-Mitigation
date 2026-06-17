import { useState, useEffect } from 'react';
import { INITIAL_NODES, generateTelemetry } from '../data/mockData';

export const useMockTelemetry = (interval = 3000) => {
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [alerts, setAlerts] = useState([
    {
      id: 'initial-1',
      title: 'High Water Loss Detected',
      details: 'Junction JUNCTION-L04 • Lang\'ata Reservoir',
      stats: 'Input: 198.6 m³/h • Output: 69.3 m³/h',
      timestamp: '2 mins ago',
      severity: 'high'
    },
    {
      id: 'initial-2',
      title: 'Abnormal Flow Variation',
      details: 'Junction JUNCTION-K03 • Kasarani',
      stats: 'Flow variation exceeds threshold (15%)',
      timestamp: '15 mins ago',
      severity: 'medium'
    }
  ]);
  const [history, setHistory] = useState([]);
  const [sparklines, setSparklines] = useState({
    input: Array(10).fill(1200),
    output: Array(10).fill(1100),
    loss: Array(10).fill(100),
    kes: Array(10).fill(25000),
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setNodes(currentNodes => {
        const nextNodes = generateTelemetry(currentNodes);
        
        // Capture new critical alerts
        const criticalNodes = nextNodes.filter(node => node.status === 'critical');
        if (criticalNodes.length > 0) {
          const newAlerts = criticalNodes.map((node, i) => ({
            id: `${node.id}-${Date.now()}-${i}`,
            title: 'Critical Flow Drop',
            details: `${node.id} • ${node.location}`,
            stats: `Input: ${node.flow_in} m³/h • Output: ${node.flow_out} m³/h`,
            timestamp: 'Just now',
            severity: 'high'
          }));
          setAlerts(prev => [...newAlerts, ...prev].slice(0, 10));
        }

        // Update history and sparklines
        const totalIn = nextNodes.reduce((acc, n) => acc + n.flow_in, 0);
        const totalOut = nextNodes.reduce((acc, n) => acc + n.flow_out, 0);
        const loss = totalIn - totalOut;
        const kes = loss * 200; // Mock multiplier for KES

        setSparklines(prev => ({
          input: [...prev.input.slice(1), totalIn],
          output: [...prev.output.slice(1), totalOut],
          loss: [...prev.loss.slice(1), loss],
          kes: [...prev.kes.slice(1), kes],
        }));

        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setHistory(prev => [...prev, { timestamp, total_in: totalIn, total_out: totalOut, loss }].slice(-20));

        return nextNodes;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [interval]);

  return { nodes, alerts, history, sparklines };
};
