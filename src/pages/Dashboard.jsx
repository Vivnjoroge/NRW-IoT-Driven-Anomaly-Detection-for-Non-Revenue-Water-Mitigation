import React, { useState } from 'react';
import SummaryCards from '../components/SummaryCards';
import NetworkMap from '../components/NetworkMap';
import AlertsPanel from '../components/AlertsPanel';
import FlowChart from '../components/FlowChart';
import Analytics from '../components/Analytics';
import { useMockTelemetry } from '../hooks/useMockTelemetry';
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
  RotateCcw
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const { nodes, alerts, history, sparklines } = useMockTelemetry(3000);

  return (
    <div className="flex min-h-screen bg-[#f3f6fc]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0b1c3d] text-slate-300 flex flex-col fixed inset-y-0 z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-black text-white text-lg leading-tight uppercase tracking-tighter">Project NRW</h1>
            <p className="text-[10px] font-bold text-slate-500 tracking-tight">Smart Water Intelligence</p>
          </div>
          <button className="ml-auto lg:hidden text-white"><Menu /></button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <NavItem icon={MapIcon} label="Network Overview" active={activeTab === 'Network Overview'} onClick={() => setActiveTab('Network Overview')} />
          <NavItem icon={Activity} label="Live Data" active={activeTab === 'Live Data'} onClick={() => setActiveTab('Live Data')} />
          <NavItem icon={Bell} label="Alerts" badge="3" active={activeTab === 'Alerts'} onClick={() => setActiveTab('Alerts')} />
          <NavItem icon={BarChart2} label="Analytics" active={activeTab === 'Analytics'} onClick={() => setActiveTab('Analytics')} />
          <NavItem icon={FileText} label="Reports" active={activeTab === 'Reports'} onClick={() => setActiveTab('Reports')} />
          <NavItem icon={Cpu} label="Devices" active={activeTab === 'Devices'} onClick={() => setActiveTab('Devices')} />
          <NavItem icon={Users} label="Users" active={activeTab === 'Users'} onClick={() => setActiveTab('Users')} />
          <NavItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-[#1a2b4b] rounded-2xl p-4 flex items-center gap-3 border border-slate-700/30">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">UM</div>
            <div className="flex-1 min-w-0">
               <p className="text-xs font-bold text-white truncate">Utility Manager</p>
               <p className="text-[10px] text-slate-500 truncate">admin@utility.co.ke</p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </div>
        </div>

        <div className="p-6 border-t border-slate-800/50">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">System Status</span>
          </div>
          <p className="text-[11px] font-bold text-white mb-1">All Systems Operational</p>
          <p className="text-[9px] text-slate-500">Last updated: 2 mins ago</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
              <Cloud className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-xs font-black text-slate-800">18°C</p>
                <p className="text-[10px] font-bold text-slate-400">Nairobi, Kenya</p>
              </div>
            </div>
            <div className="h-10 w-px bg-slate-100" />
            <div>
              <h2 className="text-lg font-bold text-slate-800">Dashboard</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time overview of your network</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="relative">
                <Bell className="w-5 h-5 text-slate-400 cursor-pointer" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[8px] font-black rounded-full flex items-center justify-center border-2 border-white">3</span>
             </div>
             <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl cursor-not-allowed">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-[11px] font-bold text-slate-600">May 19, 2025 • 09:30 AM</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
             </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 space-y-6">
          {activeTab === 'Dashboard' ? (
            <>
              <SummaryCards nodes={nodes} sparklines={sparklines} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <NetworkMap nodes={nodes} />
                  <FlowChart history={history} />
                </div>
                <div className="space-y-6">
                  <AlertsPanel alerts={alerts} />
                  <Analytics nodes={nodes} />
                </div>
              </div>
            </>
          ) : (
            <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-slate-200">
               <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 mb-4">
                  <Activity className="w-8 h-8 animate-pulse" />
               </div>
               <h3 className="text-xl font-bold text-slate-800 mb-2">{activeTab} View</h3>
               <p className="text-slate-400 text-sm font-medium">This module is currently being calibrated for Kenyan region data.</p>
               <div className="mt-8 flex gap-3">
                  <button 
                    onClick={() => setActiveTab('Dashboard')}
                    className="px-6 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all"
                  >
                    Return to Dashboard
                  </button>
               </div>
            </div>
          )}

          {/* Bottom Banner */}
          <div className="bg-blue-50/50 border border-blue-100/50 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 p-1.5 rounded-lg text-white">
                <Lightbulb className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold text-blue-800">
                Project NRW is protecting every drop in Kenya. <span className="text-blue-500 font-medium">Real-time data. Smart decisions. Sustainable future.</span>
              </p>
            </div>
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500" />
                 <span className="text-[10px] font-bold text-slate-600 uppercase">Data is live</span>
               </div>
               <RotateCcw className="w-4 h-4 text-slate-400 cursor-pointer" />
            </div>
          </div>
        </div>

        <footer className="px-8 pb-8 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
           <p>© 2025 Project NRW. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

const NavItem = ({ icon: Icon, label, active, badge, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all group ${
      active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-400'
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-white' : 'group-hover:text-white'}`} />
    <span className={`text-xs font-semibold ${active ? 'text-white' : 'group-hover:text-white'}`}>{label}</span>
    {badge && (
      <span className="ml-auto w-5 h-5 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">
        {badge}
      </span>
    )}
  </div>
);

export default Dashboard;
