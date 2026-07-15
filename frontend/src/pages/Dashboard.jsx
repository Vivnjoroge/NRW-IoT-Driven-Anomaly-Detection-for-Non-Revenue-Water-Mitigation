import React, { useState } from 'react';
import SummaryCards from '../components/SummaryCards';
import NetworkMap from '../components/NetworkMap';
import AlertsPanel from '../components/AlertsPanel';
import FlowChart from '../components/FlowChart';
import Analytics from '../components/Analytics';
import NodeGrid from '../components/NodeGrid';
import DeviceManager from '../components/DeviceManager';
import AlertsTab from '../components/AlertsTab';
import { useTelemetry } from '../hooks/useTelemetry';
import { simulateLeak } from '../lib/api';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Activity, 
  Bell, 
  BarChart2, 
  FileText, 
  Cpu, 
  Users, 
  Settings,
  Cloud,
  ChevronDown,
  Calendar,
  Lightbulb,
  Search,
  Menu,
  RotateCcw,
  Sliders,
  CheckCircle,
  Play,
  AlertOctagon,
  Clock
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const { nodes, alerts, history, sparklines, backendStatus } = useTelemetry(3000);
  
  // Dynamic calendar date and time
  const [currentDateTime, setCurrentDateTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentDateTime.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const formattedTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  
  // Custom states for interactive simulation setting
  const [threshold, setThreshold] = useState(5.0);
  const [simulationStatus, setSimulationStatus] = useState("Inactive");
  const [injectedAlerts, setInjectedAlerts] = useState([]);
  
  const handleSimulationTrigger = async () => {
    setSimulationStatus('Sending to backend...');
    try {
      await simulateLeak({
        node_id: 'JUNCTION-W02',
        location: 'Westlands Industrial Zone',
        flow_in: 120.5,
        flow_out: 25.0,
      });
      setSimulationStatus('Active (Anomalies Injected)');
    } catch (_) {
      // Backend unreachable — fall back to local inject
      const customAlert = {
        id: `manual-leak-${Date.now()}`,
        title: 'Simulated Trunk Burst',
        details: 'Junction JUNCTION-W02 • Westlands Industrial Zone',
        stats: 'Input: 120.5 m³/h • Output: 25.0 m³/h',
        timestamp: 'Just now',
        severity: 'high',
      };
      setInjectedAlerts(prev => [customAlert, ...prev]);
      setSimulationStatus('Active (Local Fallback)');
    }
  };

  const combinedAlerts = [...injectedAlerts, ...alerts];

  return (
    <div className="flex min-h-screen bg-[#f3f6fc]">
      {/* Sidebar - Deep navy themed as corporate style */}
      <aside className="w-64 bg-[#0b1c3d] text-slate-350 flex flex-col fixed inset-y-0 z-50">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800/40">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-black text-white text-base leading-tight uppercase tracking-tighter">Project NRW</h1>
            <p className="text-[9px] font-bold text-slate-500 tracking-tight uppercase">Smart IoT Analytics</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <NavItem icon={MapIcon} label="Network Overview" active={activeTab === 'Network Overview'} onClick={() => setActiveTab('Network Overview')} />
          <NavItem icon={Activity} label="Live Telemetry" active={activeTab === 'Live Telemetry'} onClick={() => setActiveTab('Live Telemetry')} />
          <NavItem icon={Bell} label="Alert Center" badge={combinedAlerts.length.toString()} active={activeTab === 'Alert Center'} onClick={() => setActiveTab('Alert Center')} />
          <NavItem icon={BarChart2} label="Analytics Panels" active={activeTab === 'Analytics Panels'} onClick={() => setActiveTab('Analytics Panels')} />
          <NavItem icon={Cpu} label="Device Manager" active={activeTab === 'Device Manager'} onClick={() => setActiveTab('Device Manager')} />
          <NavItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </nav>

        <div className="p-4 mt-auto border-t border-slate-800/40">
          <div className="bg-[#1a2b4b] rounded-2xl p-4 flex items-center gap-3 border border-slate-700/20">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">VN</div>
            <div className="flex-1 min-w-0">
               <p className="text-[11px] font-bold text-white truncate">Vivian Njoroge</p>
               <p className="text-[9px] font-semibold text-slate-500 truncate uppercase">Frontend Dev</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen flex flex-col justify-between">
        <div>
          {/* Top Header */}
          <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-40">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <Cloud className="w-8 h-8 text-blue-400" />
                <div>
                  <p className="text-xs font-black text-slate-800">18°C</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Nairobi, Kenya</p>
                </div>
              </div>
              <div className="h-10 w-px bg-slate-100" />
              <div>
                <h2 className="text-base font-bold text-slate-800">{activeTab}</h2>
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                  Project Title: Project NRW – IoT-Driven Anomaly Detection
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
               {/* Backend status badge */}
               <div className={`flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                 backendStatus === 'live'
                   ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                   : backendStatus === 'fallback'
                   ? 'bg-amber-50 text-amber-600 border-amber-200'
                   : 'bg-slate-50 text-slate-400 border-slate-200'
               }`}>
                 <span className={`w-1.5 h-1.5 rounded-full ${
                   backendStatus === 'live' ? 'bg-emerald-500 animate-pulse' :
                   backendStatus === 'fallback' ? 'bg-amber-500' : 'bg-slate-300'
                 }`} />
                 {backendStatus === 'live' ? 'API Live' : backendStatus === 'fallback' ? 'Mock Mode' : 'Connecting…'}
               </div>
               <div className="relative">
                  <Bell className="w-5 h-5 text-slate-400 cursor-pointer hover:text-slate-655" onClick={() => setActiveTab('Alert Center')} />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[8px] font-black rounded-full flex items-center justify-center border-2 border-white">
                    {combinedAlerts.length}
                  </span>
               </div>
               <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-slate-600 font-bold text-xs select-none">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{formattedDate} • {formattedTime}</span>
               </div>
            </div>
          </header>

          {/* Dashboard Content Swapper */}
          <div className="p-8">
            {activeTab === 'Dashboard' && (
              <div className="space-y-6">
                <SummaryCards nodes={nodes} sparklines={sparklines} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <NetworkMap nodes={nodes} />
                    <FlowChart history={history} />
                  </div>
                  <div className="space-y-6">
                    <AlertsPanel alerts={combinedAlerts.slice(0, 5)} />
                    <Analytics nodes={nodes} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Network Overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <NetworkMap nodes={nodes} />
                </div>
                <div className="dashboard-card bg-[#f8fafc] border border-slate-200/60 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-850 text-sm uppercase tracking-wider mb-2">Pilot Loop: Daystar University Campus</h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                      Currently running a closed-loop hydraulic network telemetry monitoring pilot. Nodes coordinate inflow metrics from Dagoretti perimeter junctions feeding Lang'ata reservoir grids.
                    </p>
                    
                    <div className="space-y-3.5 mt-6 border-t border-slate-200/50 pt-6 text-xs text-slate-500">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Total Active Nodes</span>
                        <span className="text-slate-800 font-bold">6 Deployed Sensors</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Current Average Leak Ratio</span>
                        <span className="text-rose-600 font-bold">4.8% Network-wide</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Telemetry Gateway IP</span>
                        <span className="text-slate-800 font-mono">192.168.100.45</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl text-[11px] font-semibold text-slate-500 mt-6">
                    <span className="text-blue-500 font-bold block mb-1 uppercase text-[9px] tracking-wider">Gateway Status: WiFi Operational</span>
                    Active packet ping packets transmitted successfully via campus GSM backup relays.
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Live Telemetry' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <h4 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">Real-time Node Telemetry Streams</h4>
                  <span className="text-[10px] font-bold text-slate-450 uppercase flex items-center gap-1.5 align-middle">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                    Updates every 3s
                  </span>
                </div>
                <NodeGrid nodes={nodes} />
              </div>
            )}

            {activeTab === 'Alert Center' && (
              <AlertsTab initialAlerts={combinedAlerts} />
            )}

            {activeTab === 'Analytics Panels' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Analytics nodes={nodes} />
                <FlowChart history={history} />
              </div>
            )}

            {activeTab === 'Device Manager' && (
              <DeviceManager nodes={nodes} />
            )}

            {activeTab === 'Settings' && (
              <div className="max-w-2xl mx-auto dashboard-card space-y-6">
                <h3 className="font-black text-slate-850 text-base mb-4 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-blue-500" />
                  Calibration & Calibration Settings
                </h3>

                {/* Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-slate-850">Mass-Flow Anomaly Threshold</span>
                    <span className="font-mono font-bold text-blue-600 bg-blue-55 px-2 py-0.5 rounded border border-blue-105">{threshold.toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="1.0" 
                    max="15.0" 
                    step="0.5"
                    value={threshold} 
                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Triggers a critical system incident report when a specific junction shows outflow loss values exceeding this limit. Modern WASREB benchmark standards allow up to 5% normal hydraulic variances.
                  </p>
                </div>

                {/* Injected events */}
                <div className="border-t border-slate-100 pt-6 space-y-4">
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs">Telemetry Simulation Modules</h4>
                    <p className="text-[10px] text-slate-450 mt-0.5">Inject physical mock anomalies to evaluate Dashboard alert dispatch responsiveness.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-1 flex flex-col md:flex-row justify-between items-center p-4 rounded-2xl gap-4">
                    <div>
                      <div className="text-[9px] uppercase font-black text-slate-400">Simulation Status</div>
                      <div className="font-bold text-slate-850 text-xs mt-0.5 uppercase tracking-wide">{simulationStatus}</div>
                    </div>
                    
                    <button 
                      onClick={handleSimulationTrigger}
                      className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-600/10 flex items-center gap-1.5 transition-all w-full md:w-auto justify-center"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Inject Trunk Pipe Leak</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="px-8 py-6 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white">
           <p>© 2026 Project NRW. All rights reserved.</p>
           <p className="text-slate-350">Daystar University Applied Computer Science</p>
        </footer>
      </main>
    </div>
  );
};

const NavItem = ({ icon: Icon, label, active, badge, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all group ${
      active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800/40 text-slate-400'
    }`}
  >
    <Icon className={`w-4 h-4 ${active ? 'text-white' : 'group-hover:text-white'}`} />
    <span className={`text-xs font-semibold ${active ? 'text-white' : 'group-hover:text-white'}`}>{label}</span>
    {badge && badge !== "0" && (
      <span className="ml-auto w-4 h-4 rounded-full bg-rose-500 text-white text-[8px] font-black flex items-center justify-center">
        {badge}
      </span>
    )}
  </div>
);

export default Dashboard;
