import { useMemo } from 'react';

interface ParticleFieldProps {
  count?: number;
}

export default function ParticleField({ count = 40 }: ParticleFieldProps) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      duration: `${Math.random() * 8 + 4}s`,
      delay: `${Math.random() * 5}s`,
      opacity: Math.random() * 0.3 + 0.1,
    }));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            ['--duration' as string]: p.duration,
            ['--delay' as string]: p.delay,
          }}
        />
      ))}
    </div>
  );
}
