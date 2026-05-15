import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  icon: React.ReactNode;
  color: string;
  trend?: { value: number; label: string };
  delay?: number;
}

export default function StatCard({ title, value, unit, subtitle, icon, color, trend, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="glow-card p-5 relative"
      style={{
        ['--glow-color' as string]: color,
      }}
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-4 right-4 h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}66, transparent)`,
        }}
      />

      <div className="flex items-start justify-between mb-3 relative z-10">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{
            background: `${color}15`,
            border: `1px solid ${color}30`,
            boxShadow: `0 0 15px ${color}15`,
          }}
        >
          {icon}
        </div>
        {trend && (
          <div
            className="flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full"
            style={{
              background: trend.value >= 0 ? 'rgba(0, 255, 136, 0.1)' : 'rgba(255, 51, 102, 0.1)',
              color: trend.value >= 0 ? '#00ff88' : '#ff3366',
              border: `1px solid ${trend.value >= 0 ? 'rgba(0, 255, 136, 0.2)' : 'rgba(255, 51, 102, 0.2)'}`,
            }}
          >
            {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%
          </div>
        )}
      </div>

      <div className="relative z-10">
        <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1" style={{ fontFamily: 'var(--font-body)' }}>
          {title}
        </p>
        <div className="flex items-baseline gap-1.5">
          <span
            className="text-2xl font-bold"
            style={{ fontFamily: 'var(--font-display)', color }}
          >
            {value}
          </span>
          {unit && (
            <span className="text-xs text-slate-500 font-mono">{unit}</span>
          )}
        </div>
        {subtitle && (
          <p className="text-[10px] text-slate-600 mt-1 font-mono">{subtitle}</p>
        )}
      </div>

      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-5 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${color}, transparent)` }}
      />
    </motion.div>
  );
}
