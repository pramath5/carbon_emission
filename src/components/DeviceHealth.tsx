import { motion } from 'framer-motion';
import { Wifi, WifiOff, AlertTriangle, Server, Activity } from 'lucide-react';
import type { Room } from '../types';

interface DeviceHealthProps {
  rooms: Room[];
}

export default function DeviceHealth({ rooms }: DeviceHealthProps) {
  const allDevices = rooms.flatMap(r => r.devices.map(d => ({ ...d, roomName: r.name })));
  const onlineCount = allDevices.filter(d => d.status === 'online').length;
  const warningCount = allDevices.filter(d => d.status === 'warning').length;
  const criticalCount = allDevices.filter(d => d.status === 'critical').length;
  const offlineCount = allDevices.filter(d => d.status === 'offline').length;

  const problematic = allDevices.filter(d => d.status === 'warning' || d.status === 'critical');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      className="glow-card p-5"
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{
            background: 'rgba(0, 240, 255, 0.08)',
            border: '1px solid rgba(0, 240, 255, 0.15)',
          }}
        >
          <Server size={18} className="text-cyan-400" />
        </div>
        <div>
          <h3
            className="text-sm font-semibold tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
          >
            Device Health
          </h3>
          <p className="text-[10px] text-slate-500">{allDevices.length} devices monitored</p>
        </div>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { label: 'Online', count: onlineCount, color: '#00ff88', icon: <Wifi size={12} /> },
          { label: 'Warning', count: warningCount, color: '#ffcc00', icon: <AlertTriangle size={12} /> },
          { label: 'Critical', count: criticalCount, color: '#ff3366', icon: <AlertTriangle size={12} /> },
          { label: 'Offline', count: offlineCount, color: '#475569', icon: <WifiOff size={12} /> },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.05 }}
            className="p-2 rounded-lg text-center"
            style={{ background: `${s.color}08`, border: `1px solid ${s.color}12` }}
          >
            <div className="flex items-center justify-center gap-1 mb-1" style={{ color: s.color }}>
              {s.icon}
            </div>
            <div className="text-lg font-bold font-mono" style={{ color: s.color }}>
              {s.count}
            </div>
            <div className="text-[9px] text-slate-600 uppercase">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Problematic devices list */}
      {problematic.length > 0 && (
        <div>
          <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-2">⚠ Attention Required</p>
          <div className="space-y-1.5 max-h-[150px] overflow-y-auto">
            {problematic.map((device, i) => (
              <motion.div
                key={device.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="flex items-center justify-between p-2 rounded-md"
                style={{
                  background: device.status === 'critical' ? 'rgba(255,51,102,0.06)' : 'rgba(255,204,0,0.06)',
                  border: `1px solid ${device.status === 'critical' ? 'rgba(255,51,102,0.1)' : 'rgba(255,204,0,0.1)'}`,
                }}
              >
                <div className="flex items-center gap-2">
                  <Activity size={12} style={{ color: device.status === 'critical' ? '#ff3366' : '#ffcc00' }} />
                  <div>
                    <p className="text-[11px] text-slate-300">{device.name}</p>
                    <p className="text-[9px] text-slate-600">{device.roomName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-mono text-cyan-400">{device.powerConsumption} kW</p>
                  <p className="text-[9px] font-mono text-slate-600">Eff: {device.efficiency}%</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
