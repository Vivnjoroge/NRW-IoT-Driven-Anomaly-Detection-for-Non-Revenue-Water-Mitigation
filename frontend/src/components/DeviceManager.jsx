import React from 'react';
import { Cpu, Signal, HardDrive, Wifi, Radio, Battery, Sliders, CheckCircle } from 'lucide-react';

const DeviceManager = ({ nodes }) => {
  // Static device specifications matched to our mock node IDs
  const deviceSpecs = {
    'JUNCTION-K01': { type: 'ESP32 DevKitC v4', sensor: 'Hall-Effect YF-DN50 (2)', power: 'Battery + Solar', signal: 'Wi-Fi (802.11b)', rssi: -65, battery: 92, status: 'online' },
    'JUNCTION-W02': { type: 'Raspberry Pi Zero 2 W', sensor: 'Magnetic Flowmeter (3)', power: 'Main Power Grid', signal: 'GSM Cellular (2G/3G)', rssi: -72, battery: 100, status: 'online' },
    'JUNCTION-K03': { type: 'ESP32 NodeMCU', sensor: 'Hall-Effect YF-S201 (1)', power: 'Battery Only', signal: 'Wi-Fi (802.11b)', rssi: -84, battery: 48, status: 'online' },
    'JUNCTION-L04': { type: 'ESP32 DevKitC v4', sensor: 'Hall-Effect YF-DN50 (2)', power: 'Battery + Solar', signal: 'GSM Cellular (LTE-M)', rssi: -58, battery: 89, status: 'online' },
    'JUNCTION-E05': { type: 'ESP32 NodeMCU', sensor: 'Hall-Effect YF-S201 (1)', power: 'Battery Only', signal: 'Wi-Fi (802.11b)', rssi: -87, battery: 74, status: 'online' },
    'JUNCTION-D06': { type: 'Raspberry Pi Zero 2 W', sensor: 'Magnetic Flowmeter (3)', power: 'Main Power Grid', signal: 'GSM Cellular (2G/3G)', rssi: -68, battery: 100, status: 'online' },
  };

  return (
    <div className="space-y-6">
      {/* Device Overview Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OverviewStat title="Total IoT Modules" value="6 Active Nodes" desc="0 offline / 0 suspended" icon={Cpu} color="blue" />
        <OverviewStat title="Primary Microcontroller" value="ESP32-WROOM" desc="Low power edge telemetry" icon={Sliders} color="indigo" />
        <OverviewStat title="Sensor Standard" value="Hall-Effect" desc="Industrial-grade pulse count" icon={HardDrive} color="emerald" />
      </div>

      {/* Grid listing actual devices */}
      <div>
        <h4 className="font-black text-slate-800 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-500" />
          IoT Edge Nodes Configuration
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nodes.map((node) => {
            const spec = deviceSpecs[node.id] || { type: 'Unknown Board', sensor: 'Generic Sensor', power: 'Battery', signal: 'Wi-Fi', rssi: -90, battery: 50, status: 'online' };
            const signalStrength = spec.rssi > -67 ? 'Exceptional' : (spec.rssi > -80 ? 'Good' : 'Weak');
            
            return (
              <div key={node.id} className="dashboard-card hover:border-indigo-400 transition-all duration-300">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h5 className="font-bold text-slate-850 text-sm">{node.id}</h5>
                    <span className="text-[10px] text-slate-400 font-semibold">{node.location}</span>
                  </div>
                  <span className="flex items-center gap-1 text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {spec.status}
                  </span>
                </div>

                <div className="space-y-3.5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Microcontroller</span>
                    <span className="text-slate-850 font-bold">{spec.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Flow Sensor</span>
                    <span className="text-slate-850">{spec.sensor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Power Source</span>
                    <span className="text-slate-850">{spec.power}</span>
                  </div>

                  <div className="border-t border-slate-50 pt-3 flex justify-between items-center text-[10px]">
                    {/* RSSI Signal */}
                    <div className="flex items-center gap-1">
                      {spec.signal.includes('Wi-Fi') ? <Wifi className="w-3.5 h-3.5 text-blue-500" /> : <Radio className="w-3.5 h-3.5 text-indigo-500" />}
                      <div>
                        <div className="text-slate-800 text-[10px] font-bold">{spec.signal}</div>
                        <div className="text-slate-400 text-[9px]">{spec.rssi} dBm • {signalStrength}</div>
                      </div>
                    </div>

                    {/* Battery Indicator */}
                    <div className="flex items-center gap-1 text-right">
                      <Battery className={`w-4 h-4 ${spec.battery < 50 ? 'text-amber-500' : 'text-emerald-500'}`} />
                      <div>
                        <div className="text-slate-800 font-bold">{spec.battery}%</div>
                        <div className="text-slate-400 text-[8px] uppercase">Capacity</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const OverviewStat = ({ title, value, desc, icon: Icon, color }) => {
  const colors = {
    blue: 'text-blue-500 bg-blue-50 border-blue-105',
    indigo: 'text-indigo-500 bg-indigo-50 border-indigo-105',
    emerald: 'text-emerald-500 bg-emerald-50 border-emerald-105'
  };

  return (
    <div className="dashboard-card flex items-start gap-4">
      <div className={`p-3 rounded-xl border ${colors[color] || colors.blue}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{title}</span>
        <h4 className="text-lg font-black text-slate-800 mt-0.5">{value}</h4>
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-tight mt-0.5">{desc}</p>
      </div>
    </div>
  );
};

export default DeviceManager;
