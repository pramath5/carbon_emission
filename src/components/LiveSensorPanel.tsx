import { motion } from 'framer-motion';
import {
  Zap, Gauge, Activity, Battery, CloudLightning,
  Wifi, WifiOff, Radio,
} from 'lucide-react';
import {
  LineChart, Line, ResponsiveContainer, YAxis, Tooltip, XAxis, Area, AreaChart, CartesianGrid,
} from 'recharts';
import type { SensorReading, ConnectionStatus } from '../thingspeak';
import {
  formatVoltage, formatCurrent, formatPower,
  formatEnergy, formatCO2, formatTimestamp, timeAgo,
} from '../thingspeak';

// ===== LIVE INDICATOR =====
function LiveIndicator({ status }: { status: ConnectionStatus }) {
  return (
    <div className="flex items-center gap-2">
      {status.connected ? (
        <>
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
          </span>
          <span className="text-[10px] font-mono text-green-400 tracking-wider">
            LIVE • {status.latency}ms
          </span>
        </>
      ) : (
        <>
          <span className="relative flex h-2.5 w-2.5">
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-400" />
          </span>
          <span className="text-[10px] font-mono text-red-400 tracking-wider">
            OFFLINE
          </span>
        </>
      )}
    </div>
  );
}

// ===== SENSOR GAUGE CARD =====
interface GaugeCardProps {
  label: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  color: string;
  sparkData?: number[];
  delay?: number;
}

function SensorGauge({ label, value, unit, icon, color, sparkData, delay = 0 }: GaugeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className="relative overflow-hidden rounded-xl p-4"
      style={{
        background: `linear-gradient(135deg, ${color}08, ${color}03)`,
        border: `1px solid ${color}20`,
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-3 right-3 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, ${color}50, transparent)` }}
      />

      <div className="flex items-start justify-between mb-2">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${color}15`, border: `1px solid ${color}25` }}
        >
          {icon}
        </div>
        <span className="text-[9px] font-mono text-slate-600 uppercase tracking-widest">{label}</span>
      </div>

      <div className="flex items-baseline gap-1.5 mb-2">
        <span
          className="text-2xl font-bold font-mono tabular-nums"
          style={{ color, textShadow: `0 0 20px ${color}40` }}
        >
          {value}
        </span>
        <span className="text-xs text-slate-500 font-mono">{unit}</span>
      </div>

      {/* Mini sparkline */}
      {sparkData && sparkData.length > 2 && (
        <div className="h-8 -mx-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkData.map((v, i) => ({ v, i }))}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={color}
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  );
}

// ===== MAIN PANEL =====
interface LiveSensorPanelProps {
  latest: SensorReading | null;
  history: SensorReading[];
  status: ConnectionStatus;
}

export default function LiveSensorPanel({ latest, history, status }: LiveSensorPanelProps) {
  const voltage = latest ? formatVoltage(latest.voltage) : null;
  const current = latest ? formatCurrent(latest.current) : null;
  const power = latest ? formatPower(latest.power) : null;
  const energy = latest ? formatEnergy(latest.energy) : null;
  const co2 = latest ? formatCO2(latest.co2) : null;

  // Build sparkline data from history (last 20 points)
  const tail = history.slice(-20);
  const voltageHistory = tail.map(r => r.voltage);
  const currentHistory = tail.map(r => r.current);
  const powerHistory = tail.map(r => r.power * 1000); // show watts
  const energyHistory = tail.map(r => r.energy * 1_000_000_000); // show µWh
  const co2History = tail.map(r => r.co2 * 1_000_000_000);       // show µg

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="glow-card p-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(0,240,255,0.15), rgba(139,92,246,0.1))',
              border: '1px solid rgba(0,240,255,0.2)',
              boxShadow: '0 0 25px rgba(0,240,255,0.1)',
            }}
          >
            <Radio size={20} className="text-cyan-400" />
          </div>
          <div>
            <h3
              className="text-sm font-semibold tracking-wider uppercase"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
            >
              Live Sensor Feed
            </h3>
            <p className="text-[10px] text-slate-500 font-mono">
              ThingSpeak Channel 3383394 • LED Bulb Energy Meter
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <LiveIndicator status={status} />
          {latest && (
            <span className="text-[10px] font-mono text-slate-600">
              #{latest.entryId} • {timeAgo(latest.timestamp)}
            </span>
          )}
        </div>
      </div>

      {/* Sensor Gauges Grid */}
      {latest ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-5">
          <SensorGauge
            label="Voltage"
            value={voltage!.value}
            unit={voltage!.unit}
            icon={<Zap size={16} className="text-yellow-400" />}
            color="#facc15"
            sparkData={voltageHistory}
            delay={0.05}
          />
          <SensorGauge
            label="Current"
            value={current!.value}
            unit={current!.unit}
            icon={<Activity size={16} className="text-cyan-400" />}
            color="#00f0ff"
            sparkData={currentHistory}
            delay={0.1}
          />
          <SensorGauge
            label="Power"
            value={power!.value}
            unit={power!.unit}
            icon={<Gauge size={16} className="text-purple-400" />}
            color="#8b5cf6"
            sparkData={powerHistory}
            delay={0.15}
          />
          <SensorGauge
            label="Energy"
            value={energy!.value}
            unit={energy!.unit}
            icon={<Battery size={16} className="text-green-400" />}
            color="#00ff88"
            sparkData={energyHistory}
            delay={0.2}
          />
          <SensorGauge
            label="CO₂"
            value={co2!.value}
            unit={co2!.unit}
            icon={<CloudLightning size={16} className="text-orange-400" />}
            color="#ff8800"
            sparkData={co2History}
            delay={0.25}
          />
        </div>
      ) : (
        <div className="flex items-center justify-center h-32 text-slate-600 text-sm font-mono">
          {status.connected ? 'Waiting for sensor data...' : (
            <div className="flex items-center gap-2">
              <WifiOff size={16} />
              <span>Unable to reach ThingSpeak. Retrying...</span>
            </div>
          )}
        </div>
      )}

      {/* Full-Width Live Chart */}
      {history.length > 2 && (
        <div className="mt-2">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              Power Timeline (W)
            </span>
            <span className="text-[10px] font-mono text-slate-600">
              Last {history.length} readings
            </span>
          </div>
          <div className="h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history.map(r => ({
                time: formatTimestamp(r.timestamp),
                power: +(r.power * 1000).toFixed(4),   // Convert kW to W
                current: +(r.current * 1000).toFixed(1), // Convert A to mA
              }))}>
                <defs>
                  <linearGradient id="livePowerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="liveCurrentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.04)" />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 9, fill: '#334155' }}
                  axisLine={{ stroke: 'rgba(0,240,255,0.08)' }}
                  tickLine={false}
                  interval="preserveStartEnd"
                  minTickGap={50}
                />
                <YAxis
                  tick={{ fontSize: 9, fill: '#334155' }}
                  axisLine={{ stroke: 'rgba(0,240,255,0.08)' }}
                  tickLine={false}
                  width={35}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(3,7,18,0.95)',
                    border: '1px solid rgba(0,240,255,0.2)',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                  }}
                  labelStyle={{ color: '#00f0ff' }}
                />
                <Area
                  type="monotone"
                  dataKey="power"
                  name="Power (W)"
                  stroke="#8b5cf6"
                  fill="url(#livePowerGrad)"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="current"
                  name="Current (mA)"
                  stroke="#00f0ff"
                  fill="url(#liveCurrentGrad)"
                  strokeWidth={1.5}
                  dot={false}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </motion.div>
  );
}

// ===== COMPACT LIVE STRIP (for top-bar or dashboard header) =====
export function LiveSensorStrip({ latest, status }: { latest: SensorReading | null; status: ConnectionStatus }) {
  if (!latest) return null;

  const items = [
    { label: 'V', ...formatVoltage(latest.voltage), color: '#facc15' },
    { label: 'I', ...formatCurrent(latest.current), color: '#00f0ff' },
    { label: 'P', ...formatPower(latest.power), color: '#8b5cf6' },
    { label: 'CO₂', ...formatCO2(latest.co2), color: '#ff8800' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="flex items-center gap-4 px-3 py-1.5 rounded-lg"
      style={{
        background: 'rgba(0,240,255,0.03)',
        border: '1px solid rgba(0,240,255,0.08)',
      }}
    >
      <div className="flex items-center gap-1.5">
        {status.connected ? (
          <Wifi size={11} className="text-green-400" />
        ) : (
          <WifiOff size={11} className="text-red-400" />
        )}
        <span className="text-[9px] font-mono text-slate-600">SENSOR</span>
      </div>
      <div className="h-3 w-px bg-cyan-900/30" />
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1">
          <span className="text-[9px] font-mono text-slate-600">{item.label}:</span>
          <span className="text-[10px] font-mono font-bold" style={{ color: item.color }}>
            {item.value}
          </span>
          <span className="text-[8px] font-mono text-slate-700">{item.unit}</span>
        </div>
      ))}
    </motion.div>
  );
}
