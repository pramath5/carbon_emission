import { motion } from 'framer-motion';
import { AlertTriangle, Info, XCircle, CheckCircle, Clock } from 'lucide-react';
import type { Alert } from '../types';

interface AlertsPanelProps {
  alerts: Alert[];
}

const alertStyles: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
  critical: {
    color: '#ff3366',
    bg: 'rgba(255, 51, 102, 0.06)',
    icon: <XCircle size={16} />,
  },
  warning: {
    color: '#ffcc00',
    bg: 'rgba(255, 204, 0, 0.06)',
    icon: <AlertTriangle size={16} />,
  },
  info: {
    color: '#00f0ff',
    bg: 'rgba(0, 240, 255, 0.06)',
    icon: <Info size={16} />,
  },
};

function formatTimeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

export default function AlertsPanel({ alerts }: AlertsPanelProps) {
  const sorted = [...alerts].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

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
            Alert Center
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">
            {alerts.filter(a => !a.resolved).length} active alerts
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="pulse-indicator danger" />
          <span className="text-[10px] font-mono text-red-400">
            {alerts.filter(a => a.type === 'critical' && !a.resolved).length} critical
          </span>
        </div>
      </div>

      <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
        {sorted.map((alert, i) => {
          const style = alertStyles[alert.type];
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className={`p-3.5 rounded-lg relative overflow-hidden transition-all duration-300 ${
                alert.resolved ? 'opacity-50' : ''
              }`}
              style={{
                background: style.bg,
                border: `1px solid ${style.color}15`,
              }}
            >
              {/* Urgency line */}
              {!alert.resolved && alert.type === 'critical' && (
                <div
                  className="absolute left-0 top-0 bottom-0 w-[2px]"
                  style={{ background: style.color }}
                >
                  <div
                    className="w-full h-full"
                    style={{ background: style.color, animation: 'blink 1s infinite' }}
                  />
                </div>
              )}

              <div className="flex items-start gap-3">
                <span style={{ color: style.color }} className="mt-0.5">{style.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-semibold text-slate-200">{alert.title}</h4>
                    <div className="flex items-center gap-1 text-[9px] font-mono text-slate-600 flex-shrink-0">
                      <Clock size={9} />
                      {formatTimeAgo(alert.timestamp)}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{alert.message}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded-full"
                      style={{
                        background: `${style.color}10`,
                        color: style.color,
                        border: `1px solid ${style.color}20`,
                      }}
                    >
                      {alert.department}
                    </span>
                    {alert.resolved && (
                      <span className="text-[9px] font-mono text-green-400 flex items-center gap-1">
                        <CheckCircle size={9} /> Resolved
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
