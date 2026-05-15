import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface CircularMeterProps {
  value: number;
  max: number;
  label: string;
  unit?: string;
  size?: number;
  color?: string;
  delay?: number;
}

export default function CircularMeter({
  value,
  max,
  label,
  unit = '%',
  size = 120,
  color = '#00f0ff',
  delay = 0,
}: CircularMeterProps) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(value / max, 1);
  const offset = circumference * (1 - percentage);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="circular-progress" width={size} height={size}>
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(0, 240, 255, 0.08)"
            strokeWidth="6"
          />
          {/* Progress arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: 'easeOut' }}
            style={{
              filter: `drop-shadow(0 0 6px ${color}66)`,
            }}
          />
          {/* Tick marks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * 360;
            const rad = (angle - 90) * (Math.PI / 180);
            const x1 = size / 2 + (radius + 2) * Math.cos(rad);
            const y1 = size / 2 + (radius + 2) * Math.sin(rad);
            const x2 = size / 2 + (radius - 3) * Math.cos(rad);
            const y2 = size / 2 + (radius - 3) * Math.sin(rad);
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(0, 240, 255, 0.15)"
                strokeWidth="1"
              />
            );
          })}
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-xl font-bold"
            style={{ fontFamily: 'var(--font-display)', color }}
          >
            {Math.round(value)}
          </span>
          <span className="text-[10px] text-slate-500 font-mono">{unit}</span>
        </div>
      </div>
      <span className="text-[11px] text-slate-400 uppercase tracking-wider text-center"
        style={{ fontFamily: 'var(--font-body)' }}>
        {label}
      </span>
    </motion.div>
  );
}
