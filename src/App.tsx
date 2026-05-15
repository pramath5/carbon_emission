import { useState, useEffect, useCallback, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Leaf, Thermometer, Activity, Monitor,
  TrendingDown, Building2,
} from 'lucide-react';

// Components
import LoadingScreen from './components/LoadingScreen';
import ParticleField from './components/ParticleField';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatCard from './components/StatCard';
import CircularMeter from './components/CircularMeter';
import HospitalMap from './components/HospitalMap';
import AIInsightsPanel from './components/AIInsightsPanel';
import AlertsPanel from './components/AlertsPanel';
import SustainabilityCard from './components/SustainabilityCard';
import DeviceHealth from './components/DeviceHealth';
import { EnergyLineChart, DepartmentBarChart, EfficiencyRadar } from './components/Charts';

// Lazy load heavy 3D scene
import HeroScene from './components/HeroScene';

// Data
import {
  generateHospitalRooms,
  generateEnergyData,
  generateAlerts,
  generateAIInsights,
  getSustainabilityMetrics,
  getDepartmentAnalytics,
  simulateLiveUpdate,
} from './data';

import type { Room } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const [rooms, setRooms] = useState<Room[]>([]);
  const [energyData] = useState(generateEnergyData);
  const [alerts] = useState(generateAlerts);
  const [aiInsights] = useState(generateAIInsights);
  const [sustainability] = useState(getSustainabilityMetrics);
  const [departments] = useState(getDepartmentAnalytics);
  const [tick, setTick] = useState(0);

  // Initialize rooms
  useEffect(() => {
    setRooms(generateHospitalRooms());
  }, []);

  // Simulate live data updates
  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setRooms(prev => simulateLiveUpdate(prev));
      setTick(t => t + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  // Totals
  const totalPower = rooms.reduce((s, r) => s + r.powerConsumption, 0);
  const totalCarbon = rooms.reduce((s, r) => s + r.carbonEmission, 0);
  const totalDevices = rooms.reduce((s, r) => s + r.devices.length, 0);
  const onlineDevices = rooms.reduce(
    (s, r) => s + r.devices.filter(d => d.status === 'online').length,
    0
  );
  const avgTemp = rooms.length
    ? (rooms.reduce((s, r) => s + r.temperature, 0) / rooms.length).toFixed(1)
    : '0';
  const unresolvedAlerts = alerts.filter(a => !a.resolved).length;

  // Page transitions
  const pageTransition = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.4 },
  };

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen relative">
          {/* Background Effects */}
          <div className="grid-background" />
          <ParticleField count={30} />
          <div className="scanlines" />

          {/* Ambient glow orbs */}
          <div
            className="ambient-glow"
            style={{ top: '-200px', left: '-200px', background: 'radial-gradient(circle, rgba(0,240,255,0.08), transparent)' }}
          />
          <div
            className="ambient-glow"
            style={{ bottom: '-200px', right: '-200px', background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent)' }}
          />

          {/* Sidebar */}
          <Sidebar
            activeView={activeView}
            onViewChange={setActiveView}
            alertCount={unresolvedAlerts}
          />

          {/* Top Bar */}
          <TopBar
            alertCount={unresolvedAlerts}
            onAlertClick={() => setActiveView('alerts')}
          />

          {/* Main Content */}
          <main className="main-content">
            <AnimatePresence mode="wait">
              {/* ===== DASHBOARD VIEW ===== */}
              {activeView === 'dashboard' && (
                <motion.div key="dashboard" {...pageTransition}>
                  {/* 3D Hero */}
                  <div className="mb-6 relative">
                    <Suspense fallback={
                      <div className="w-full h-[280px] flex items-center justify-center">
                        <span className="text-xs font-mono text-slate-600">Loading 3D Scene...</span>
                      </div>
                    }>
                      <HeroScene />
                    </Suspense>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                        <h2
                          className="text-3xl font-bold tracking-[0.25em] uppercase neon-text mb-2"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          COMMAND CENTER
                        </h2>
                        <p className="text-sm text-slate-500 tracking-widest uppercase">
                          Real-Time Hospital Energy Intelligence
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Stat Cards Row */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                    <StatCard
                      title="Total Power"
                      value={totalPower.toFixed(1)}
                      unit="kW"
                      icon={<Zap size={20} className="text-cyan-400" />}
                      color="#00f0ff"
                      trend={{ value: -3.2, label: 'vs yesterday' }}
                      delay={0.05}
                    />
                    <StatCard
                      title="Carbon Emission"
                      value={totalCarbon.toFixed(1)}
                      unit="kg/hr"
                      icon={<Leaf size={20} className="text-green-400" />}
                      color="#00ff88"
                      trend={{ value: -5.8, label: 'vs yesterday' }}
                      delay={0.1}
                    />
                    <StatCard
                      title="Avg Temperature"
                      value={avgTemp}
                      unit="°C"
                      icon={<Thermometer size={20} className="text-orange-400" />}
                      color="#ff8800"
                      trend={{ value: 0.5, label: 'vs baseline' }}
                      delay={0.15}
                    />
                    <StatCard
                      title="Active Devices"
                      value={`${onlineDevices}/${totalDevices}`}
                      icon={<Monitor size={20} className="text-purple-400" />}
                      color="#8b5cf6"
                      subtitle="98.2% uptime"
                      delay={0.2}
                    />
                    <StatCard
                      title="Carbon Target"
                      value={sustainability.carbonReduction.toFixed(1)}
                      unit="%"
                      icon={<TrendingDown size={20} className="text-green-400" />}
                      color="#22d3ee"
                      trend={{ value: -2.1, label: 'improving' }}
                      delay={0.25}
                    />
                    <StatCard
                      title="Departments"
                      value={departments.length}
                      icon={<Building2 size={20} className="text-blue-400" />}
                      color="#0066ff"
                      subtitle="All operational"
                      delay={0.3}
                    />
                  </div>

                  {/* Circular Meters */}
                  <div className="glow-card p-5 mb-6">
                    <h3
                      className="text-sm font-semibold tracking-wider uppercase mb-4"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
                    >
                      System Vitals
                    </h3>
                    <div className="flex items-center justify-around flex-wrap gap-4">
                      <CircularMeter value={sustainability.score} max={100} label="Sustainability" unit="/100" color="#00ff88" delay={0.1} />
                      <CircularMeter value={sustainability.renewablePercentage} max={100} label="Renewable" unit="%" color="#00f0ff" delay={0.2} />
                      <CircularMeter value={82} max={100} label="Grid Efficiency" unit="%" color="#8b5cf6" delay={0.3} />
                      <CircularMeter value={sustainability.efficiencyGain} max={30} label="Efficiency Gain" unit="%" color="#ffcc00" delay={0.4} />
                      <CircularMeter value={96} max={100} label="Uptime" unit="%" color="#22d3ee" delay={0.5} />
                    </div>
                  </div>

                  {/* Charts Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <EnergyLineChart data={energyData} />
                    <DepartmentBarChart data={departments} />
                  </div>

                  {/* Bottom Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <AIInsightsPanel insights={aiInsights.slice(0, 4)} />
                    </div>
                    <AlertsPanel alerts={alerts} />
                  </div>
                </motion.div>
              )}

              {/* ===== HOSPITAL MAP VIEW ===== */}
              {activeView === 'hospital' && (
                <motion.div key="hospital" {...pageTransition}>
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold tracking-[0.2em] uppercase neon-text mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Hospital Digital Twin
                    </h2>
                    <p className="text-xs text-slate-500 tracking-wider">
                      Interactive Floor Visualization — Click any room for detailed analysis
                    </p>
                  </div>

                  <HospitalMap rooms={rooms} />

                  {/* Summary cards below map */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <StatCard
                      title="Rooms Monitored"
                      value={rooms.length}
                      icon={<Building2 size={18} className="text-cyan-400" />}
                      color="#00f0ff"
                      delay={0.1}
                    />
                    <StatCard
                      title="Critical Rooms"
                      value={rooms.filter(r => r.emissionLevel === 'critical').length}
                      icon={<Activity size={18} className="text-red-400" />}
                      color="#ff3366"
                      delay={0.15}
                    />
                    <StatCard
                      title="Total Occupancy"
                      value={rooms.reduce((s, r) => s + r.occupancy, 0)}
                      subtitle={`/ ${rooms.reduce((s, r) => s + r.maxOccupancy, 0)} max`}
                      icon={<Activity size={18} className="text-purple-400" />}
                      color="#8b5cf6"
                      delay={0.2}
                    />
                    <StatCard
                      title="Avg Room Temp"
                      value={avgTemp}
                      unit="°C"
                      icon={<Thermometer size={18} className="text-orange-400" />}
                      color="#ff8800"
                      delay={0.25}
                    />
                  </div>
                </motion.div>
              )}

              {/* ===== ANALYTICS VIEW ===== */}
              {activeView === 'analytics' && (
                <motion.div key="analytics" {...pageTransition}>
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold tracking-[0.2em] uppercase neon-text mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Energy Analytics
                    </h2>
                    <p className="text-xs text-slate-500 tracking-wider">
                      Comprehensive Power & Emission Analysis
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <EnergyLineChart data={energyData} />
                    <DepartmentBarChart data={departments} />
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <EfficiencyRadar data={departments} />
                    <SustainabilityCard metrics={sustainability} />
                  </div>
                </motion.div>
              )}

              {/* ===== AI INSIGHTS VIEW ===== */}
              {activeView === 'ai' && (
                <motion.div key="ai" {...pageTransition}>
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold tracking-[0.2em] uppercase neon-text mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      AI Intelligence Hub
                    </h2>
                    <p className="text-xs text-slate-500 tracking-wider">
                      Neural Network Optimization & Predictions
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <AIInsightsPanel insights={aiInsights} />
                    <div className="space-y-6">
                      <SustainabilityCard metrics={sustainability} />
                      <EfficiencyRadar data={departments} />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ===== SUSTAINABILITY VIEW ===== */}
              {activeView === 'sustainability' && (
                <motion.div key="sustainability" {...pageTransition}>
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold tracking-[0.2em] uppercase neon-text mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Sustainability Center
                    </h2>
                    <p className="text-xs text-slate-500 tracking-wider">
                      Environmental Impact & Carbon Reduction
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SustainabilityCard metrics={sustainability} />
                    <EnergyLineChart data={energyData} />
                  </div>
                </motion.div>
              )}

              {/* ===== ALERTS VIEW ===== */}
              {activeView === 'alerts' && (
                <motion.div key="alerts" {...pageTransition}>
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold tracking-[0.2em] uppercase neon-text mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Alert Command
                    </h2>
                    <p className="text-xs text-slate-500 tracking-wider">
                      System-Wide Alert Monitoring
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <AlertsPanel alerts={alerts} />
                    <DeviceHealth rooms={rooms} />
                  </div>
                </motion.div>
              )}

              {/* ===== DEVICES VIEW ===== */}
              {activeView === 'devices' && (
                <motion.div key="devices" {...pageTransition}>
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold tracking-[0.2em] uppercase neon-text mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Device Control Matrix
                    </h2>
                    <p className="text-xs text-slate-500 tracking-wider">
                      All Connected Medical & Infrastructure Devices
                    </p>
                  </div>
                  <DeviceHealth rooms={rooms} />
                </motion.div>
              )}




              {/* ===== SETTINGS VIEW ===== */}
              {activeView === 'settings' && (
                <motion.div key="settings" {...pageTransition}>
                  <div className="mb-6">
                    <h2
                      className="text-xl font-bold tracking-[0.2em] uppercase neon-text mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      System Configuration
                    </h2>
                    <p className="text-xs text-slate-500 tracking-wider">
                      Dashboard Settings & Preferences
                    </p>
                  </div>
                  <div className="glow-card p-6">
                    <div className="space-y-4">
                      {[
                        { label: 'Live Data Refresh Rate', value: '3 seconds', desc: 'Frequency of simulated live updates' },
                        { label: 'Emission Thresholds', value: 'Default', desc: 'Green < 5, Yellow < 15, Orange < 30, Red ≥ 30 kg/hr' },
                        { label: 'Analysis Engine', value: 'CarbonTrace v2.4', desc: 'Emission detection and optimization model' },
                        { label: 'Data Retention', value: '90 days', desc: 'Historical data storage period' },
                        { label: 'Alert Notifications', value: 'Enabled', desc: 'Real-time push alerts for critical events' },
                      ].map((setting, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + i * 0.05 }}
                          className="flex items-center justify-between p-3 rounded-lg"
                          style={{ background: 'rgba(0,240,255,0.03)', border: '1px solid rgba(0,240,255,0.06)' }}
                        >
                          <div>
                            <p className="text-sm text-slate-300">{setting.label}</p>
                            <p className="text-[10px] text-slate-600">{setting.desc}</p>
                          </div>
                          <span className="text-xs font-mono text-cyan-400">{setting.value}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      )}
    </>
  );
}
