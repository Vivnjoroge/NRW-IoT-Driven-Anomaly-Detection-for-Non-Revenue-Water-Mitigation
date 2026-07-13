import React, { useState } from 'react';
import { AlertTriangle, Clock, ShieldAlert, CheckCircle, Flame, Wrench } from 'lucide-react';

const AlertsTab = ({ initialAlerts }) => {
  const [alerts, setAlerts] = useState(
    initialAlerts.map(a => ({ ...a, status: 'unresolved', dispatchedTech: null }))
  );
  const [filter, setFilter] = useState('all');
  const [dispatchStatus, setDispatchStatus] = useState({}); // Stores loading states for dispatching individual alerts

  const handleDispatch = (alertId) => {
    // Set status to dispatching
    setDispatchStatus(prev => ({ ...prev, [alertId]: 'dispatching' }));
    
    // Choose a random student technician
    const techs = ['Newton Muchiri', 'Oscar Omondi', 'Sammy Gituma', 'Noel Nanjekho'];
    const randomTech = techs[Math.floor(Math.random() * techs.length)];

    setTimeout(() => {
      setAlerts(prev => prev.map(alert => {
        if (alert.id === alertId) {
          return {
            ...alert,
            status: 'dispatched',
            dispatchedTech: randomTech
          };
        }
        return alert;
      }));
      setDispatchStatus(prev => ({ ...prev, [alertId]: 'done' }));
    }, 1500); // 1.5 second simulated dispatch lag
  };

  const handleResolve = (alertId) => {
    setAlerts(prev => prev.map(alert => {
      if (alert.id === alertId) {
        return {
          ...alert,
          status: 'resolved'
        };
      }
      return alert;
    }));
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return alert.status !== 'resolved';
    if (filter === 'dispatched') return alert.status === 'dispatched';
    if (filter === 'unresolved') return alert.status === 'unresolved';
    if (filter === 'resolved') return alert.status === 'resolved';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Filters Header bar */}
      <div className="bg-white border border-slate-100 p-4 rounded-2xl flex justify-between items-center shadow-sm">
        <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-500" />
          Active Incident logs
        </h4>
        <div className="flex gap-2">
          {['all', 'unresolved', 'dispatched', 'resolved'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-all border ${
                filter === f 
                  ? 'bg-slate-850 hover:bg-slate-900 border-slate-850 text-white' 
                  : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of incident feeds */}
      <div className="grid grid-cols-1 gap-4">
        {filteredAlerts.length === 0 ? (
          <div className="min-h-[250px] flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-100 p-8 text-center">
            <CheckCircle className="w-12 h-12 text-emerald-500 mb-3" />
            <h5 className="font-bold text-slate-800 text-sm">No Incidents Found</h5>
            <p className="text-slate-400 text-xs mt-1">There are no anomalies matching the selected filters.</p>
          </div>
        ) : (
          filteredAlerts.map(alert => (
            <div
              key={alert.id}
              className={`dashboard-card flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-l-4 transition-all hover:shadow-sm ${
                alert.status === 'resolved' 
                  ? 'border-l-emerald-500 bg-emerald-50/10' 
                  : (alert.status === 'dispatched' ? 'border-l-blue-500 bg-blue-50/5' : 'border-l-rose-500 bg-rose-50/5')
              }`}
            >
              <div className="flex gap-4 items-start">
                <div className={`p-2.5 rounded-xl mt-1 shrink-0 ${
                  alert.status === 'resolved' 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : (alert.status === 'dispatched' ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600')
                }`}>
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h5 className="font-extrabold text-slate-850 text-sm leading-snug">{alert.title}</h5>
                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest ${
                      alert.severity === 'high' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs font-semibold mt-1">{alert.details}</p>
                  <p className="text-slate-450 text-[11px] font-mono mt-0.5">{alert.stats}</p>

                  <div className="flex items-center gap-4 text-[10px] text-slate-450 mt-3 font-semibold">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Filed {alert.timestamp}</span>
                    {alert.dispatchedTech && (
                      <span className="text-blue-600 font-bold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Wrench className="w-3 h-3 text-blue-500" /> Crew Dispatched: {alert.dispatchedTech}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions panel */}
              <div className="flex gap-2 shrink-0 w-full md:w-auto border-t md:border-t-0 border-slate-100 pt-4 md:pt-0 justify-end">
                {alert.status === 'unresolved' && (
                  <button
                    disabled={dispatchStatus[alert.id] === 'dispatching'}
                    onClick={() => handleDispatch(alert.id)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-600/10 transition-all flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {dispatchStatus[alert.id] === 'dispatching' ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                        <span>Mailing crew...</span>
                      </>
                    ) : (
                      <>
                        <Wrench className="w-3.5 h-3.5" />
                        <span>Dispatch Maintenance</span>
                      </>
                    )}
                  </button>
                )}

                {alert.status === 'dispatched' && (
                  <button
                    onClick={() => handleResolve(alert.id)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/10 transition-all flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Resolve Leak</span>
                  </button>
                )}

                {alert.status === 'resolved' && (
                  <span className="text-emerald-500 font-black text-xs uppercase tracking-widest flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>Resolved</span>
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertsTab;
