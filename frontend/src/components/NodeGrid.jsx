import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Info } from 'lucide-react';

const NodeGrid = ({ nodes }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {nodes.map((node) => (
        <motion.div
          layout
          key={node.id}
          className={`glass p-4 rounded-xl border border-white/5 relative overflow-hidden transition-all duration-500`}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-mono text-brand-accent font-bold">{node.id}</h3>
            <StatusBadge status={node.status} />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>{node.location}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/40 p-2 rounded-lg">
                <span className="text-[10px] text-slate-500 block uppercase font-bold">Inflow</span>
                <span className="text-white font-mono">{node.flow_in} m³/h</span>
              </div>
              <div className="bg-slate-800/40 p-2 rounded-lg">
                <span className="text-[10px] text-slate-500 block uppercase font-bold">Outflow</span>
                <span className="text-white font-mono">{node.flow_out} m³/h</span>
              </div>
            </div>

            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-4">
              <motion.div 
                animate={{ width: `${(node.flow_out / node.flow_in) * 100}%` }}
                className={`h-full ${node.status === 'critical' ? 'bg-danger' : 'bg-brand-primary'}`}
              />
            </div>
          </div>

          {node.status === 'critical' && (
            <div className="absolute inset-0 border-2 border-danger/30 rounded-xl animate-ripple pointer-events-none" />
          )}
        </motion.div>
      ))}
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const configs = {
    normal: { color: 'bg-green-500/20 text-green-400', label: 'Normal', dot: 'bg-green-500' },
    warning: { color: 'bg-warning/20 text-warning', label: 'Warning', dot: 'bg-warning' },
    critical: { color: 'bg-danger/20 text-danger', label: 'Critical', dot: 'bg-danger' },
  };
  const config = configs[status];
  
  return (
    <div className={`flex items-center gap-2 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${config.color}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
      {config.label}
    </div>
  );
};

export default NodeGrid;
