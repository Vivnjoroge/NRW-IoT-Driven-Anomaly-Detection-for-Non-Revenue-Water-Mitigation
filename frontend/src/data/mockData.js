export const INITIAL_NODES = [
  { id: 'JUNCTION-K01', location: 'Kibera Main Supply', status: 'normal', flow_in: 45.2, flow_out: 44.8 },
  { id: 'JUNCTION-W02', location: 'Westlands Industrial Zone', status: 'normal', flow_in: 120.5, flow_out: 119.2 },
  { id: 'JUNCTION-K03', location: 'Kasarani Residential Block', status: 'normal', flow_in: 32.8, flow_out: 31.5 },
  { id: 'JUNCTION-L04', location: 'Lang\'ata Reservoir Hub', status: 'normal', flow_in: 540.2, flow_out: 538.5 },
  { id: 'JUNCTION-E05', location: 'Embakasi Pipeline-1', status: 'normal', flow_in: 18.4, flow_out: 17.9 },
  { id: 'JUNCTION-D06', location: 'Dagoretti East Perimeter', status: 'normal', flow_in: 65.1, flow_out: 64.2 },
];


export const generateTelemetry = (currentNodes) => {
  return currentNodes.map(node => {
    // Randomly fluctuate flow
    const fluctuation = (Math.random() - 0.5) * 2;
    const new_in = Math.max(5, node.flow_in + fluctuation);
    
    // Simulate anomaly chance (5%)
    const isAnomaly = Math.random() < 0.05;
    let new_out;
    
    if (isAnomaly) {
      // Significant loss (leak/theft)
      new_out = new_in * (0.8 + Math.random() * 0.1); // 10-20% loss
    } else {
      // Normal variation (0.5 - 2% loss naturally)
      new_out = new_in * (0.98 + Math.random() * 0.015);
    }

    const loss_pct = ((new_in - new_out) / new_in) * 100;
    const status = loss_pct > 5 ? 'critical' : (loss_pct > 3 ? 'warning' : 'normal');

    return {
      ...node,
      flow_in: parseFloat(new_in.toFixed(2)),
      flow_out: parseFloat(new_out.toFixed(2)),
      status,
      timestamp: new Date().toISOString()
    };
  });
};
