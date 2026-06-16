import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { TrendingUp } from 'lucide-react';

const Analytics = ({ nodes }) => {
  const data = [
    { name: 'High Severity', value: 3, color: '#ef4444' },
    { name: 'Medium Severity', value: 4, color: '#f59e0b' },
    { name: 'Low Severity', value: 5, color: '#3b82f6' },
  ];

  return (
    <div className="dashboard-card h-[400px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-slate-800">Leak Detection Summary</h3>
        <select className="text-[10px] font-bold bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 outline-none">
          <option>This Month</option>
        </select>
      </div>

      <div className="flex-1 flex gap-4 items-center">
        <div className="w-1/2 h-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
             <span className="text-3xl font-black text-slate-800">12</span>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Events</span>
          </div>
        </div>

        <div className="w-1/2 space-y-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[11px] font-semibold text-slate-500">{item.name}</span>
              </div>
              <span className="text-[11px] font-bold text-slate-800">{item.value} ({Math.round(item.value/12*100)}%)</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 bg-emerald-50 rounded-xl p-4 flex justify-between items-center border border-emerald-100">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg text-emerald-500 shadow-sm">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-emerald-800">Potential Savings</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-black text-emerald-800">KES 2.1M</p>
          <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest">This month</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
