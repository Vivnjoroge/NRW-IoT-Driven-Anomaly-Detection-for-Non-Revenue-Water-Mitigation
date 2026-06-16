import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Clock, ChevronRight } from 'lucide-react';

const AlertsPanel = ({ alerts }) => {
  return (
    <div className="dashboard-card flex flex-col h-[450px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-800">Active Alerts</h3>
        <button className="text-[10px] font-bold text-blue-500 uppercase tracking-widest hover:underline">View all</button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
        <AnimatePresence initial={false}>
          {alerts.map((alert) => (
            <motion.div
              layout
              key={alert.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-4 border-l-4 rounded-r-xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-50 transition-all hover:scale-[1.01] ${
                alert.severity === 'high' ? 'border-l-rose-500' : 'border-l-warning'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                   <AlertTriangle className={`w-4 h-4 ${alert.severity === 'high' ? 'text-rose-500' : 'text-warning'}`} />
                   <h4 className="text-xs font-bold text-slate-800">{alert.title}</h4>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">{alert.timestamp}</span>
              </div>
              
              <div className="space-y-1 ml-6">
                <p className="text-[10px] font-bold text-slate-500">{alert.details}</p>
                <p className="text-[10px] text-slate-400">{alert.stats}</p>
              </div>

              <div className="mt-4 flex justify-end">
                <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded tracking-widest ${
                  alert.severity === 'high' ? 'bg-rose-100 text-rose-600' : 'bg-orange-100 text-orange-600'
                }`}>
                  {alert.severity}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AlertsPanel;
