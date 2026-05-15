import { motion } from 'framer-motion';
import {
  Lightbulb, Wind, TrendingUp, Calendar,
  Snowflake, Wrench, Brain, Sparkles,
} from 'lucide-react';
import type { AIInsight } from '../types';

interface AIInsightsPanelProps {
  insights: AIInsight[];
}

const iconMap: Record<string, React.ReactNode> = {
  lightbulb: <Lightbulb size={18} />,
  wind: <Wind size={18} />,
  'trending-up': <TrendingUp size={18} />,
  calendar: <Calendar size={18} />,
  snowflake: <Snowflake size={18} />,
  wrench: <Wrench size={18} />,
};

const categoryColors: Record<string, { color: string; bg: string; border: string }> = {
  optimization: { color: '#00f0ff', bg: 'rgba(0, 240, 255, 0.06)', border: 'rgba(0, 240, 255, 0.15)' },
  warning: { color: '#ffcc00', bg: 'rgba(255, 204, 0, 0.06)', border: 'rgba(255, 204, 0, 0.15)' },
  prediction: { color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.06)', border: 'rgba(139, 92, 246, 0.15)' },
  schedule: { color: '#00ff88', bg: 'rgba(0, 255, 136, 0.06)', border: 'rgba(0, 255, 136, 0.15)' },
};

export default function AIInsightsPanel({ insights }: AIInsightsPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glow-card p-5"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(0, 240, 255, 0.1))',
            border: '1px solid rgba(139, 92, 246, 0.2)',
          }}
        >
          <Brain size={18} className="text-purple-400" />
        </div>
        <div>
          <h3
            className="text-sm font-semibold tracking-wider uppercase"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
          >
            Insights Engine
          </h3>
          <p className="text-[10px] text-slate-500 flex items-center gap-1">
            <Sparkles size={10} className="text-purple-400" />
            Powered by CarbonTrace Analytics
          </p>
        </div>
      </div>

      {/* Insights */}
      <div className="space-y-3">
        {insights.map((insight, i) => {
          const cat = categoryColors[insight.category];
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              whileHover={{ x: 4, scale: 1.01 }}
              className="p-4 rounded-lg cursor-pointer transition-all duration-300"
              style={{
                background: cat.bg,
                border: `1px solid ${cat.border}`,
              }}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ color: cat.color, background: `${cat.color}10` }}
                >
                  {iconMap[insight.icon] || <Brain size={18} />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4
                      className="text-xs font-semibold"
                      style={{ color: cat.color, fontFamily: 'var(--font-body)' }}
                    >
                      {insight.title}
                    </h4>
                    <span
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        background: `${cat.color}15`,
                        color: cat.color,
                        border: `1px solid ${cat.color}20`,
                      }}
                    >
                      {insight.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    {insight.description}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] font-mono text-green-400">
                      Impact: {insight.impact}
                    </span>
                    <span className="text-[10px] font-mono text-slate-600">
                      Confidence: {insight.confidence}%
                    </span>
                    {/* Confidence bar */}
                    <div className="flex-1 h-1 rounded-full bg-slate-800 overflow-hidden max-w-[60px]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${insight.confidence}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: cat.color }}
                      />
                    </div>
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
