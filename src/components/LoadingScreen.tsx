import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    'INITIALIZING CARBONTRACE...',
    'CONNECTING TO HOSPITAL NETWORK...',
    'LOADING DEVICE TELEMETRY...',
    'CALIBRATING EMISSION SENSORS...',
    'SYSTEM READY',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 8 + 2;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return 100;
        }
        return next;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const phaseIndex = Math.min(Math.floor(progress / 20), phases.length - 1);
    setPhase(phaseIndex);
  }, [progress]);

  return (
    <AnimatePresence>
      {progress <= 100 && (
        <motion.div
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
          style={{
            background: 'radial-gradient(ellipse at center, #0a1628 0%, #030712 100%)',
          }}
        >
          {/* Ambient glows */}
          <div
            className="absolute w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0, 240, 255, 0.08), transparent 70%)',
              filter: 'blur(80px)',
            }}
          />
          <div
            className="absolute w-[300px] h-[300px] rounded-full"
            style={{
              top: '20%',
              right: '20%',
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.06), transparent 70%)',
              filter: 'blur(60px)',
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="relative z-10 mb-12"
          >
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 mx-auto"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(139, 92, 246, 0.1))',
                border: '1px solid rgba(0, 240, 255, 0.2)',
                boxShadow: '0 0 40px rgba(0, 240, 255, 0.1)',
              }}
            >
              <span className="text-3xl">⚕️</span>
            </div>
            <h1
              className="text-2xl font-bold tracking-[0.3em] text-center neon-text"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              CARBONTRACE
            </h1>
            <p className="text-xs text-slate-600 text-center tracking-[0.2em] mt-1 uppercase">
              Hospital Carbon Emission Monitor
            </p>
          </motion.div>

          {/* Progress Bar */}
          <div className="relative z-10 w-72">
            <div className="flex items-center justify-between mb-2">
              <motion.p
                key={phase}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] font-mono text-cyan-400 tracking-wider"
              >
                {phases[phase]}
              </motion.p>
              <span className="text-[10px] font-mono text-slate-600">
                {Math.round(progress)}%
              </span>
            </div>

            {/* Bar track */}
            <div
              className="h-1 rounded-full overflow-hidden"
              style={{
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid rgba(0, 240, 255, 0.06)',
              }}
            >
              <motion.div
                className="h-full rounded-full relative"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #00f0ff, #8b5cf6)',
                  boxShadow: '0 0 10px rgba(0, 240, 255, 0.4)',
                  transition: 'width 0.15s ease-out',
                }}
              />
            </div>

            {/* Decorative data blocks */}
            <div className="flex items-center gap-1 mt-4 justify-center">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: progress > i * 5 ? 0.6 : 0.1 }}
                  className="w-2 h-1 rounded-sm"
                  style={{
                    background: progress > i * 5 ? '#00f0ff' : 'rgba(0, 240, 255, 0.1)',
                    boxShadow: progress > i * 5 ? '0 0 4px rgba(0, 240, 255, 0.3)' : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Scanlines */}
          <div className="scanlines" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
