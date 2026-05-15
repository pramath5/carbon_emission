import { motion } from 'framer-motion';
import { Leaf, TreePine, DollarSign, TrendingDown, Zap, Recycle } from 'lucide-react';
import type { SustainabilityMetrics } from '../types';
import CircularMeter from './CircularMeter';

interface SustainabilityCardProps {
  metrics: SustainabilityMetrics;
}

export default function SustainabilityCard({ metrics }: SustainabilityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glow-card p-5"
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{
            background: 'rgba(0, 255, 136, 0.1)',
            border: '1px solid rgba(0, 255, 136, 0.2)',
          }}
        >
          <Leaf size={18} className="text-green-400" />
        </div>
        <div>
          <h3
            className="text-sm font-semibold tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-display)', color: '#00ff88' }}
          >
            Sustainability Score
          </h3>
          <p className="text-[10px] text-slate-500">Environmental Impact Dashboard</p>
        </div>
      </div>

      {/* Score circle + metrics */}
      <div className="flex items-start gap-6">
        <CircularMeter
          value={metrics.score}
          max={100}
          label="Overall Score"
          unit="/100"
          size={130}
          color="#00ff88"
          delay={0.2}
        />

        <div className="flex-1 grid grid-cols-2 gap-3">
          {[
            { icon: <TrendingDown size={14} />, label: 'Carbon Reduction', value: `${metrics.carbonReduction}%`, color: '#00ff88' },
            { icon: <Recycle size={14} />, label: 'Renewable Energy', value: `${metrics.renewablePercentage}%`, color: '#00f0ff' },
            { icon: <Zap size={14} />, label: 'Efficiency Gain', value: `${metrics.efficiencyGain}%`, color: '#ffcc00' },
            { icon: <TreePine size={14} />, label: 'Trees Equivalent', value: metrics.treesEquivalent.toLocaleString(), color: '#22d3ee' },
            { icon: <DollarSign size={14} />, label: 'Cost Savings', value: `$${(metrics.costSavings / 1000).toFixed(1)}K`, color: '#8b5cf6' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="p-2.5 rounded-lg"
              style={{
                background: `${item.color}06`,
                border: `1px solid ${item.color}12`,
              }}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span style={{ color: item.color }}>{item.icon}</span>
                <span className="text-[9px] text-slate-600 uppercase">{item.label}</span>
              </div>
              <span className="text-sm font-bold font-mono" style={{ color: item.color }}>
                {item.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
