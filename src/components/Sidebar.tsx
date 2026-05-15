import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Building2,
  Brain,
  Bell,
  Settings,
  Leaf,
  Activity,
  BarChart3,
  Radio,
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  alertCount: number;
}

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Command Center' },
  { id: 'live', icon: Radio, label: 'Live Sensor' },
  { id: 'hospital', icon: Building2, label: 'Hospital Map' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'ai', icon: Brain, label: 'AI Insights' },
  { id: 'sustainability', icon: Leaf, label: 'Sustainability' },
  { id: 'alerts', icon: Bell, label: 'Alerts' },
  { id: 'devices', icon: Activity, label: 'Devices' },

  { id: 'settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar({ activeView, onViewChange, alertCount }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed left-0 top-0 bottom-0 z-50 w-[68px] flex flex-col items-center py-5 gap-1"
      style={{
        background: 'linear-gradient(180deg, rgba(6, 18, 38, 0.95) 0%, rgba(3, 7, 18, 0.98) 100%)',
        borderRight: '1px solid rgba(0, 240, 255, 0.08)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <div className="mb-6 relative">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #00f0ff22, #8b5cf622)',
            border: '1px solid rgba(0, 240, 255, 0.2)',
          }}
        >
          <Leaf size={22} className="text-cyan-400" />
        </div>
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent, #00f0ff, transparent)' }}
        />
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-1.5 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewChange(item.id)}
              className={`sidebar-icon ${isActive ? 'active' : ''}`}
              title={item.label}
            >
              <Icon size={20} />
              {item.id === 'alerts' && alertCount > 0 && (
                <span className="notification-badge" />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom status */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-1.5" title="System Online">
          <span className="pulse-indicator" />
          <span className="text-[10px] font-mono text-green-400">ON</span>
        </div>
      </div>
    </motion.aside>
  );
}
