import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const FlowChart = ({ history }) => {
  return (
    <div className="dashboard-card h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-slate-800 font-bold">Flow Balance Trend</h3>
          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">m³/h over time</p>
        </div>
        <select className="text-[10px] font-bold bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none">
          <option>Last 24 Hours</option>
          <option>Last 7 Days</option>
        </select>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="timestamp" 
              fontSize={10} 
              axisLine={false} 
              tickLine={false} 
              stroke="#94a3b8"
              tickMargin={10}
            />
            <YAxis 
              fontSize={10} 
              axisLine={false} 
              tickLine={false} 
              stroke="#94a3b8" 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
            />
            <Legend verticalAlign="top" align="left" iconType="plainline" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '20px' }} />
            
            <Line 
              name="Input Flow (m³/h)"
              type="monotone" 
              dataKey="total_in" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={false}
              animationDuration={1000}
            />
            <Line 
              name="Output Flow (m³/h)"
              type="monotone" 
              dataKey="total_out" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={false}
              animationDuration={1000}
            />
            <Line 
              name="Water Loss (m³/h)"
              type="monotone" 
              dataKey="loss" 
              stroke="#ef4444" 
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FlowChart;
