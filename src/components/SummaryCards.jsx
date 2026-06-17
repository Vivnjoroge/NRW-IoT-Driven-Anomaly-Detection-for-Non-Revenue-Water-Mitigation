import React from 'react';
import { Droplets, Activity, Zap, Wallet } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const SummaryCards = ({ nodes, sparklines }) => {
  const totalIn = nodes.reduce((acc, n) => acc + n.flow_in, 0);
  const totalOut = nodes.reduce((acc, n) => acc + n.flow_out, 0);
  const lossAmount = totalIn - totalOut;
  const lossPct = (lossAmount / totalIn) * 100;
  const kesLoss = lossAmount * 200; // Mock current loss in KES

  const cards = [
    { 
      label: 'Total Input Flow', 
      value: `${totalIn.toLocaleString()} m³/h`, 
      subValue: '+4.2% vs yesterday', 
      icon: Droplets, 
      color: 'blue', 
      data: sparklines.input.map(v => ({ v })) 
    },
    { 
      label: 'Total Output Flow', 
      value: `${totalOut.toLocaleString()} m³/h`, 
      subValue: '+3.1% vs yesterday', 
      icon: Zap, 
      color: 'emerald', 
      data: sparklines.output.map(v => ({ v })) 
    },
    { 
      label: 'Water Loss (NRW)', 
      value: `${lossAmount.toLocaleString()} m³/h`, 
      subValue: `${lossPct.toFixed(1)}% of input`, 
      icon: Activity, 
      color: 'rose', 
      data: sparklines.loss.map(v => ({ v })) 
    },
    { 
      label: 'Estimated Loss (KES)', 
      value: `KES ${kesLoss.toLocaleString()} /hr`, 
      subValue: `KES ${(kesLoss * 24).toLocaleString()} /day`, 
      icon: Wallet, 
      color: 'indigo', 
      data: sparklines.kes.map(v => ({ v })) 
    },
  ];

  const colors = {
    blue: 'text-blue-500 bg-blue-50',
    emerald: 'text-emerald-500 bg-emerald-50',
    rose: 'text-rose-500 bg-rose-50',
    indigo: 'text-indigo-500 bg-indigo-50',
  };

  const lineColors = {
    blue: '#3b82f6',
    emerald: '#10b981',
    rose: '#f43f5e',
    indigo: '#6366f1',
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => (
        <div key={card.label} className="dashboard-card group hover:border-brand-primary transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2.5 rounded-xl ${colors[card.color]}`}>
              <card.icon className="w-5 h-5" />
            </div>
            <div className="h-10 w-20">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={card.data}>
                  <Line 
                    type="monotone" 
                    dataKey="v" 
                    stroke={lineColors[card.color]} 
                    strokeWidth={2} 
                    dot={false} 
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{card.label}</p>
            <h3 className="text-xl font-bold text-slate-800">{card.value}</h3>
            <p className={`text-[10px] font-bold mt-1 ${card.color === 'rose' ? 'text-rose-500' : 'text-emerald-500'}`}>
              {card.subValue}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
