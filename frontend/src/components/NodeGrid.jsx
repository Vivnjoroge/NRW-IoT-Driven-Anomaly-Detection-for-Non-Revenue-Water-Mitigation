import React from 'react';
import { MapPin, Info, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const NodeGrid = ({ nodes }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {nodes.map((node) => {
        const lossAmount = node.flow_in - node.flow_out;
        const lossPct = ((lossAmount / node.flow_in) * 100);
        
        return (
          <div
            key={node.id}
            className={`dashboard-card relative overflow-hidden transition-all duration-300 hover:shadow-md hover:border-blue-400 flex flex-col justify-between ${
              node.status === 'critical' ? 'border-rose-200 bg-rose-50/20' : (node.status === 'warning' ? 'border-amber-200 bg-amber-50/10' : '')
            }`}
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm tracking-tight">{node.id}</h3>
                  <div className="flex items-center gap-1 text-slate-400 text-[10px] mt-0.5 font-semibold">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{node.location}</span>
                  </div>
                </div>
                <StatusBadge status={node.status} />
              </div>
              
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <div className="flex items-center gap-1 mb-1">
                    <ArrowDownLeft className="w-3.5 h-3.5 text-blue-500" />
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Inflow</span>
                  </div>
                  <span className="text-slate-800 font-mono font-black text-sm">{node.flow_in.toFixed(1)} m³/h</span>
                </div>
                <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <div className="flex items-center gap-1 mb-1">
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Outflow</span>
                  </div>
                  <span className="text-slate-800 font-mono font-black text-sm">{node.flow_out.toFixed(1)} m³/h</span>
                </div>
              </div>

              {/* Loss Metric inside small helper */}
              <div className="mt-4 flex justify-between items-center bg-slate-50/50 border border-slate-100/50 px-3 py-2 rounded-xl text-[11px]">
                <span className="font-semibold text-slate-500">Loss / Discrepancy</span>
                <span className={`font-mono font-bold ${lossPct > 5 ? 'text-rose-600' : 'text-slate-600'}`}>
                  {lossAmount.toFixed(2)} m³/h ({lossPct.toFixed(1)}%)
                </span>
              </div>
            </div>

            <div>
              {/* Progress bar */}
              <div className="mt-4">
                <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase mb-1">
                  <span>Flow Ratio</span>
                  <span className={node.status === 'critical' ? 'text-rose-500' : 'text-slate-500'}>
                    {((node.flow_out / node.flow_in) * 100).toFixed(0)}% delivered
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${Math.min(100, (node.flow_out / node.flow_in) * 100)}%` }}
                    className={`h-full transition-all duration-500 rounded-full ${
                      node.status === 'critical' ? 'bg-rose-500 animate-pulse' : (node.status === 'warning' ? 'bg-amber-500' : 'bg-blue-500')
                    }`}
                  />
                </div>
              </div>
            </div>

            {node.status === 'critical' && (
              <div className="absolute inset-0 border-2 border-rose-500/20 rounded-2xl pointer-events-none" />
            )}
          </div>
        );
      })}
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const configs = {
    normal: { color: 'bg-emerald-50 text-emerald-600 border-emerald-100', label: 'Normal', dot: 'bg-emerald-500' },
    warning: { color: 'bg-amber-50 text-amber-600 border-amber-100', label: 'Warning', dot: 'bg-amber-500' },
    critical: { color: 'bg-rose-50 text-rose-600 border-rose-100', label: 'Critical', dot: 'bg-rose-500' },
  };
  const config = configs[status] || configs.normal;
  
  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${config.color}`}>
      <span className={`w-2.5 h-2.5 rounded-full ${config.dot} animate-pulse`} />
      {config.label}
    </div>
  );
};

export default NodeGrid;
