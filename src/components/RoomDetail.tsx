import { motion } from 'framer-motion';
import {
  X, Zap, Leaf, Thermometer, Users,
  Activity, Wifi, WifiOff, AlertTriangle,
  TrendingUp, TrendingDown,
} from 'lucide-react';
import type { Room, Device } from '../types';
import { getEmissionColor } from '../data';

interface RoomDetailProps {
  room: Room;
  onClose: () => void;
}

const getStatusColor = (status: Device['status']) => {
  switch (status) {
    case 'online': return '#00ff88';
    case 'warning': return '#ffcc00';
    case 'critical': return '#ff3366';
    case 'offline': return '#475569';
  }
};

const getStatusIcon = (status: Device['status']) => {
  switch (status) {
    case 'online': return <Wifi size={12} />;
    case 'warning': return <AlertTriangle size={12} />;
    case 'critical': return <AlertTriangle size={12} />;
    case 'offline': return <WifiOff size={12} />;
  }
};

const getDeviceIcon = (type: string) => {
  const icons: Record<string, string> = {
    ventilator: '🫁', monitor: '📺', pump: '💉', lighting: '💡',
    hvac: '❄️', oxygen: '🫧', anesthesia: '😷', surgical: '🔪',
    equipment: '🛠️', centrifuge: '🔄', microscope: '🔬',
    refrigeration: '🧊', ventilation: '🌬️', sterilizer: '🧹',
    defibrillator: '⚡', xray: '📡', suction: '🔧', mri: '🧲',
    cooling: '❄️', computer: '💻', server: '🖥️', ups: '🔋',
    network: '🌐', display: '📱', comm: '📞',
  };
  return icons[type] || '⚙️';
};

export default function RoomDetail({ room, onClose }: RoomDetailProps) {
  const emColor = getEmissionColor(room.emissionLevel);
  const totalPower = room.devices.reduce((sum, d) => sum + d.powerConsumption, 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.85, y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="glass-card w-full max-w-3xl max-h-[85vh] overflow-y-auto"
        style={{ border: `1px solid ${emColor}33` }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="p-5 border-b"
          style={{ borderColor: `${emColor}22` }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{
                  background: `${emColor}15`,
                  border: `1px solid ${emColor}30`,
                  boxShadow: `0 0 20px ${emColor}15`,
                }}
              >
                {room.type === 'ICU' ? '🏥' : room.type === 'Operation Theater' ? '⚕️' :
                 room.type === 'Emergency' ? '🚑' : room.type === 'Lab' ? '🔬' :
                 room.type === 'MRI Suite' ? '🧲' : room.type === 'Server Room' ? '🖥️' :
                 room.type === 'Pharmacy' ? '💊' : room.type === 'Waiting Area' ? '🪑' : '🛏️'}
              </div>
              <div>
                <h2
                  className="text-lg font-bold tracking-wider uppercase"
                  style={{ fontFamily: 'var(--font-display)', color: emColor }}
                >
                  {room.name}
                </h2>
                <p className="text-xs text-slate-500">
                  Floor {room.floor} • {room.type} • {room.devices.length} devices connected
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <X size={20} className="text-slate-400" />
            </motion.button>
          </div>

          {/* Quick stats row */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {[
              { icon: <Zap size={14} />, label: 'Power', value: `${room.powerConsumption.toFixed(1)} kW`, color: '#00f0ff' },
              { icon: <Leaf size={14} />, label: 'Carbon', value: `${room.carbonEmission.toFixed(1)} kg/hr`, color: '#00ff88' },
              { icon: <Thermometer size={14} />, label: 'Temp', value: `${room.temperature}°C`, color: '#ff8800' },
              { icon: <Users size={14} />, label: 'Occupancy', value: `${room.occupancy}/${room.maxOccupancy}`, color: '#8b5cf6' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="flex items-center gap-2 p-2.5 rounded-lg"
                style={{
                  background: `${stat.color}08`,
                  border: `1px solid ${stat.color}15`,
                }}
              >
                <span style={{ color: stat.color }}>{stat.icon}</span>
                <div>
                  <p className="text-[9px] text-slate-600 uppercase">{stat.label}</p>
                  <p className="text-xs font-bold font-mono" style={{ color: stat.color }}>
                    {stat.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Devices Grid */}
        <div className="p-5">
          <h3
            className="text-xs font-semibold tracking-wider uppercase mb-4"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
          >
            Connected Devices
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {room.devices.map((device, i) => {
              const statusColor = getStatusColor(device.status);
              const powerPercent = (device.powerConsumption / (totalPower || 1)) * 100;

              return (
                <motion.div
                  key={device.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="p-3.5 rounded-lg relative overflow-hidden"
                  style={{
                    background: 'rgba(0, 8, 20, 0.5)',
                    border: `1px solid ${statusColor}22`,
                  }}
                >
                  {/* Energy flow bar */}
                  <div
                    className="absolute bottom-0 left-0 h-[2px] energy-flow"
                    style={{
                      width: `${powerPercent}%`,
                      background: `linear-gradient(90deg, transparent, ${statusColor}44, ${statusColor}66)`,
                    }}
                  />

                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{getDeviceIcon(device.type)}</span>
                      <div>
                        <p className="text-xs font-semibold text-slate-200" style={{ fontFamily: 'var(--font-body)' }}>
                          {device.name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span style={{ color: statusColor }}>{getStatusIcon(device.status)}</span>
                          <span className="text-[10px] font-mono capitalize" style={{ color: statusColor }}>
                            {device.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-mono text-cyan-400">{device.powerConsumption} kW</p>
                      <p className="text-[10px] font-mono text-slate-600">{device.carbonEmission} kg/hr</p>
                    </div>
                  </div>

                  {/* Progress bars */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div>
                      <div className="flex items-center justify-between text-[9px] mb-1">
                        <span className="text-slate-600">Uptime</span>
                        <span className="font-mono text-green-400">{device.uptime}%</span>
                      </div>
                      <div className="h-1 rounded-full bg-green-900/20 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${device.uptime}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                          className="h-full rounded-full"
                          style={{ background: '#00ff88' }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-[9px] mb-1">
                        <span className="text-slate-600">Efficiency</span>
                        <span className="font-mono text-cyan-400">{device.efficiency}%</span>
                      </div>
                      <div className="h-1 rounded-full bg-cyan-900/20 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${device.efficiency}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                          className="h-full rounded-full"
                          style={{ background: '#00f0ff' }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* AI Recommendations for this room */}
          <div className="mt-5 p-4 rounded-lg holo-gradient" style={{ border: '1px solid rgba(139, 92, 246, 0.15)' }}>
            <h4
              className="text-xs font-semibold tracking-wider uppercase mb-3 text-purple-400"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              🤖 AI Recommendations
            </h4>
            <div className="space-y-2">
              {[
                `Optimize ${room.type} HVAC schedule during low occupancy periods — potential 18% energy saving`,
                `${room.devices.find(d => d.status === 'warning')?.name || 'Lighting system'} showing efficiency degradation — schedule preventive maintenance`,
                `Predicted peak load at 14:00 — pre-cool room by 2°C at 13:30 for optimal efficiency`,
              ].map((rec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-2 text-[11px] text-slate-400"
                >
                  <span className="text-purple-400 mt-0.5">▸</span>
                  {rec}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
