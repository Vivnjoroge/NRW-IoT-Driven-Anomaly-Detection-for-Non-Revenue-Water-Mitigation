import React from 'react';

const NetworkMap = ({ nodes }) => {
  // Hardcoded positions to mimic the reference image map
  const positions = {
    'JUNCTION-K01': { x: 150, y: 180, color: '#10b981' },
    'JUNCTION-W02': { x: 350, y: 100, color: '#10b981' },
    'JUNCTION-K03': { x: 300, y: 250, color: '#f59e0b' },
    'JUNCTION-L04': { x: 450, y: 220, color: '#ef4444' },
    'JUNCTION-E05': { x: 550, y: 300, color: '#64748b' },
    'JUNCTION-D06': { x: 70, y: 70, color: '#10b981' },
  };

  const connections = [
    ['JUNCTION-D06', 'JUNCTION-K01'],
    ['JUNCTION-K01', 'JUNCTION-W02'],
    ['JUNCTION-K01', 'JUNCTION-K03'],
    ['JUNCTION-W02', 'JUNCTION-L04'],
    ['JUNCTION-K03', 'JUNCTION-L04'],
    ['JUNCTION-L04', 'JUNCTION-E05'],
  ];

  return (
    <div className="dashboard-card h-[450px] relative overflow-hidden flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-slate-800">Network Overview</h3>
        <div className="flex gap-4">
          <LegendItem color="#10b981" label="Normal" />
          <LegendItem color="#f59e0b" label="Warning" />
          <LegendItem color="#ef4444" label="Alert" />
          <LegendItem color="#64748b" label="Offline" />
        </div>
      </div>

      <div className="flex-1 bg-slate-50 rounded-xl relative border border-slate-100 overflow-hidden">
        {/* Subtle grid pattern to look like a map */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        
        <svg className="absolute inset-0 w-full h-full p-8" viewBox="0 0 600 350">
          {/* Connections */}
          {connections.map(([a, b], i) => {
            const start = positions[a];
            const end = positions[b];
            if (!start || !end) return null;
            return (
              <line 
                key={i} 
                x1={start.x} y1={start.y} 
                x2={end.x} y2={end.y} 
                stroke="#3b82f6" 
                strokeWidth="2" 
                strokeDasharray="4 4"
                className="opacity-20"
              />
            );
          })}

          {/* Nodes */}
          {nodes.map(node => {
            const pos = positions[node.id];
            if (!pos) return null;
            const statusColor = node.status === 'critical' ? '#ef4444' : (node.status === 'warning' ? '#f59e0b' : '#10b981');
            
            return (
              <g key={node.id}>
                {node.status === 'critical' && (
                  <circle cx={pos.x} cy={pos.y} r="20" fill={statusColor} className="opacity-20 animate-ping" />
                )}
                <circle cx={pos.x} cy={pos.y} r="8" fill="white" stroke={statusColor} strokeWidth="3" />
                <foreignObject x={pos.x + 12} y={pos.y - 20} width="100" height="40">
                  <div className="text-[10px] font-bold">
                    <div className="text-slate-800 leading-none">{node.id.replace('JUNCTION-', 'J')}</div>
                    <div className="text-[#3b82f6] tracking-tighter">{node.flow_in} m³/h</div>
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>

        {/* Map UI Controls */}
        <div className="absolute left-4 bottom-4 flex flex-col gap-1">
          <button className="bg-white border border-slate-200 p-1.5 rounded shadow-sm hover:bg-slate-50 font-bold">+</button>
          <button className="bg-white border border-slate-200 p-1.5 rounded shadow-sm hover:bg-slate-50 font-bold">-</button>
          <button className="bg-white border border-slate-200 p-1.5 rounded shadow-sm hover:bg-slate-50 mt-2">🧭</button>
        </div>
      </div>
    </div>
  );
};

const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-1.5">
    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{label}</span>
  </div>
);

export default NetworkMap;
