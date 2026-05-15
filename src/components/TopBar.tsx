import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Wifi,
  WifiOff,
  Clock,
  Radio,
  Maximize2,
} from 'lucide-react';
import type { SensorReading, ConnectionStatus } from '../thingspeak';
import { formatPower, formatCO2, timeAgo } from '../thingspeak';

interface TopBarProps {
  alertCount: number;
  onAlertClick: () => void;
  sensorLatest?: SensorReading | null;
  connectionStatus?: ConnectionStatus;
}

export default function TopBar({ alertCount, onAlertClick, sensorLatest, connectionStatus }: TopBarProps) {
  const [time, setTime] = useState(new Date());
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (d: Date) => {
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isConnected = connectionStatus?.connected ?? false;
  const latencyText = connectionStatus?.latency && connectionStatus.latency > 0
    ? `${connectionStatus.latency}ms`
    : '---';

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="fixed top-0 left-[68px] right-0 z-40 h-14 flex items-center justify-between px-6"
      style={{
        background: 'linear-gradient(90deg, rgba(6, 18, 38, 0.9) 0%, rgba(3, 7, 18, 0.95) 100%)',
        borderBottom: '1px solid rgba(0, 240, 255, 0.08)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Left: Title */}
      <div className="flex items-center gap-4">
        <div>
          <h1
            className="text-sm font-bold tracking-[0.2em] uppercase"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
          >
            CarbonTrace
          </h1>
          <p className="text-[10px] text-slate-500 tracking-wider uppercase">
            Hospital Carbon Emission Monitor
          </p>
        </div>
        <div className="h-6 w-px bg-cyan-900/30 mx-2" />

        {/* Live Sensor Status */}
        <div className="flex items-center gap-2">
          {isConnected ? (
            <>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-[11px] font-mono text-green-400">LIVE</span>
            </>
          ) : (
            <>
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500" />
              </span>
              <span className="text-[11px] font-mono text-yellow-500">SENSOR OFFLINE</span>
            </>
          )}
        </div>

        {/* Mini live values */}
        {sensorLatest && isConnected && (
          <>
            <div className="h-6 w-px bg-cyan-900/20" />
            <div className="hidden md:flex items-center gap-3">
              {(() => {
                const p = formatPower(sensorLatest.power);
                const c = formatCO2(sensorLatest.co2);
                return (
                  <>
                    <span className="text-[10px] font-mono">
                      <span className="text-slate-600">P:</span>
                      <span className="text-purple-400 ml-1">{p.value} {p.unit}</span>
                    </span>
                    <span className="text-[10px] font-mono">
                      <span className="text-slate-600">CO₂:</span>
                      <span className="text-green-400 ml-1">{c.value} {c.unit}</span>
                    </span>
                    <span className="text-[9px] font-mono text-slate-700">
                      {timeAgo(sensorLatest.timestamp)}
                    </span>
                  </>
                );
              })()}
            </div>
          </>
        )}
      </div>

      {/* Right: Status */}
      <div className="flex items-center gap-4">
        {/* Connection */}
        <div className="flex items-center gap-1.5" title={isConnected ? 'ThingSpeak Connected' : 'ThingSpeak Disconnected'}>
          {isConnected ? (
            <Wifi size={14} className="text-green-400" />
          ) : (
            <WifiOff size={14} className="text-red-400" />
          )}
          <span className="text-[10px] font-mono text-slate-500">{latencyText}</span>
        </div>

        {/* Clock */}
        <div className="flex items-center gap-2 text-right">
          <Clock size={14} className="text-slate-500" />
          <div>
            <div className="text-xs font-mono neon-text">{formatTime(time)}</div>
            <div className="text-[9px] text-slate-600">{formatDate(time)}</div>
          </div>
        </div>

        <div className="h-6 w-px bg-cyan-900/30" />

        {/* Alerts */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onAlertClick}
          className="relative p-2 rounded-lg hover:bg-cyan-900/20 transition-colors"
        >
          <Bell size={18} className="text-slate-400" />
          {alertCount > 0 && (
            <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-red-500 text-[9px] text-white flex items-center justify-center font-bold blink">
              {alertCount}
            </span>
          )}
        </motion.button>

        {/* Fullscreen */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleFullscreen}
          className="p-2 rounded-lg hover:bg-cyan-900/20 transition-colors"
          title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
        >
          <Maximize2 size={16} className="text-slate-400" />
        </motion.button>
      </div>
    </motion.header>
  );
}
