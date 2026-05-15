import { motion } from 'framer-motion';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart,
  PolarGrid, PolarAngleAxis, Radar,
} from 'recharts';
import type { EnergyDataPoint, DepartmentAnalytics } from '../types';

// ===== CUSTOM TOOLTIP =====
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="glass-card p-3 text-xs border border-cyan-900/30"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      <p className="text-cyan-400 mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} style={{ color: entry.color }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
};

// ===== ENERGY LINE CHART =====
interface EnergyChartProps {
  data: EnergyDataPoint[];
}

export function EnergyLineChart({ data }: EnergyChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glow-card p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3
            className="text-sm font-semibold tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
          >
            Energy Consumption
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">24-Hour Power & Carbon Overview</p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400" /> Power (kW)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-purple-400" /> Carbon (kg)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400" /> Renewable (%)
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="powerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00f0ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="carbonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.06)" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: '#475569' }}
            axisLine={{ stroke: 'rgba(0,240,255,0.1)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#475569' }}
            axisLine={{ stroke: 'rgba(0,240,255,0.1)' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="power"
            name="Power"
            stroke="#00f0ff"
            fill="url(#powerGrad)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="carbon"
            name="Carbon"
            stroke="#8b5cf6"
            fill="url(#carbonGrad)"
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="renewable"
            name="Renewable"
            stroke="#00ff88"
            strokeWidth={1.5}
            dot={false}
            strokeDasharray="4 4"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

// ===== DEPARTMENT BAR CHART =====
interface DeptChartProps {
  data: DepartmentAnalytics[];
}

export function DepartmentBarChart({ data }: DeptChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glow-card p-5"
    >
      <div className="mb-4">
        <h3
          className="text-sm font-semibold tracking-wider uppercase"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
        >
          Department Analytics
        </h3>
        <p className="text-[10px] text-slate-500 mt-0.5">Power Consumption by Department</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={20}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.06)" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 9, fill: '#475569' }}
            axisLine={{ stroke: 'rgba(0,240,255,0.1)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#475569' }}
            axisLine={{ stroke: 'rgba(0,240,255,0.1)' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="power" name="Power (kW)" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <motion.rect key={i} fill={entry.color} fillOpacity={0.7} />
            ))}
          </Bar>
          <Bar dataKey="carbon" name="Carbon (kg)" radius={[4, 4, 0, 0]} fill="#8b5cf644" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

// ===== EFFICIENCY RADAR =====
export function EfficiencyRadar({ data }: DeptChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="glow-card p-5"
    >
      <div className="mb-4">
        <h3
          className="text-sm font-semibold tracking-wider uppercase"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
        >
          Efficiency Matrix
        </h3>
        <p className="text-[10px] text-slate-500 mt-0.5">Department Efficiency Comparison</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(0,240,255,0.1)" />
          <PolarAngleAxis
            dataKey="name"
            tick={{ fontSize: 9, fill: '#64748b' }}
          />
          <Radar
            name="Efficiency"
            dataKey="efficiency"
            stroke="#00f0ff"
            fill="#00f0ff"
            fillOpacity={0.15}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
