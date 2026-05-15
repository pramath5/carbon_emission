import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thermometer, Users, Zap, Leaf, X } from 'lucide-react';
import type { Room } from '../types';
import { getEmissionColor, getEmissionBg } from '../data';
import RoomDetail from './RoomDetail';

interface HospitalMapProps {
  rooms: Room[];
}

// Room icon mapping
const getRoomIcon = (type: string) => {
  switch (type) {
    case 'ICU': return '🏥';
    case 'Operation Theater': return '⚕️';
    case 'Emergency': return '🚑';
    case 'Lab': return '🔬';
    case 'MRI Suite': return '🧲';
    case 'Server Room': return '🖥️';
    case 'Pharmacy': return '💊';
    case 'Waiting Area': return '🪑';
    case 'Ward': return '🛏️';
    default: return '📍';
  }
};

export default function HospitalMap({ rooms }: HospitalMapProps) {
  const [hoveredRoom, setHoveredRoom] = useState<Room | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent, room: Room) => {
    const rect = e.currentTarget.closest('.hospital-map-container')?.getBoundingClientRect();
    if (rect) {
      setTooltipPos({
        x: e.clientX - rect.left + 15,
        y: e.clientY - rect.top - 10,
      });
    }
    setHoveredRoom(room);
  }, []);

  const scale = 0.92;
  const mapWidth = 1080 * scale;
  const mapHeight = 450 * scale;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="glow-card p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3
              className="text-sm font-semibold tracking-wider uppercase"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
            >
              Hospital Digital Twin
            </h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Floor 1 — Real-time Emission Heatmap</p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm" style={{ background: '#00ff8833', border: '1px solid #00ff8855' }} />
              Low
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm" style={{ background: '#ffcc0033', border: '1px solid #ffcc0055' }} />
              Moderate
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm" style={{ background: '#ff880033', border: '1px solid #ff880055' }} />
              High
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm" style={{ background: '#ff336633', border: '1px solid #ff336655' }} />
              Critical
            </span>
          </div>
        </div>

        {/* Map Container */}
        <div
          className="hospital-map-container relative overflow-hidden rounded-lg mx-auto"
          style={{
            width: '100%',
            maxWidth: mapWidth + 40,
            background: 'rgba(0, 8, 20, 0.6)',
            border: '1px solid rgba(0, 240, 255, 0.06)',
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />

          <svg
            viewBox={`-10 -10 ${1100} ${470}`}
            className="w-full"
            style={{ maxHeight: 480 }}
          >
            {/* Corridor lines */}
            <line x1="0" y1="147" x2="1080" y2="147" stroke="rgba(0,240,255,0.08)" strokeWidth="2" strokeDasharray="8 4" />
            <line x1="0" y1="312" x2="1080" y2="312" stroke="rgba(0,240,255,0.08)" strokeWidth="2" strokeDasharray="8 4" />

            {/* Rooms */}
            {rooms.map((room) => {
              const emColor = getEmissionColor(room.emissionLevel);
              const emBg = getEmissionBg(room.emissionLevel);
              const isHovered = hoveredRoom?.id === room.id;
              const isSelected = selectedRoom?.id === room.id;

              return (
                <g
                  key={room.id}
                  className="cursor-pointer transition-all duration-300"
                  onMouseMove={(e: any) => handleMouseMove(e, room)}
                  onMouseLeave={() => setHoveredRoom(null)}
                  onClick={() => setSelectedRoom(room)}
                >
                  {/* Room background */}
                  <rect
                    x={room.x}
                    y={room.y}
                    width={room.width}
                    height={room.height}
                    rx={6}
                    fill={emBg}
                    stroke={isHovered || isSelected ? emColor : `${emColor}44`}
                    strokeWidth={isHovered || isSelected ? 2 : 1}
                    style={{
                      filter: isHovered ? `drop-shadow(0 0 8px ${emColor}44)` : 'none',
                      transition: 'all 0.3s ease',
                    }}
                  />

                  {/* Animated pulse border for critical */}
                  {room.emissionLevel === 'critical' && (
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.width}
                      height={room.height}
                      rx={6}
                      fill="none"
                      stroke={emColor}
                      strokeWidth="1"
                      opacity="0.4"
                    >
                      <animate
                        attributeName="opacity"
                        values="0.4;0.1;0.4"
                        dur="1.5s"
                        repeatCount="indefinite"
                      />
                    </rect>
                  )}

                  {/* Room icon */}
                  <text
                    x={room.x + 14}
                    y={room.y + 24}
                    fontSize="16"
                  >
                    {getRoomIcon(room.type)}
                  </text>

                  {/* Room name */}
                  <text
                    x={room.x + 36}
                    y={room.y + 22}
                    fill={emColor}
                    fontSize="11"
                    fontFamily="'Orbitron', monospace"
                    fontWeight="600"
                  >
                    {room.name.length > 20 ? room.name.substring(0, 18) + '…' : room.name}
                  </text>

                  {/* Power indicator */}
                  <text
                    x={room.x + 14}
                    y={room.y + 46}
                    fill="#94a3b8"
                    fontSize="10"
                    fontFamily="'Share Tech Mono', monospace"
                  >
                    ⚡ {room.powerConsumption.toFixed(1)} kW
                  </text>

                  {/* Carbon indicator */}
                  <text
                    x={room.x + 14}
                    y={room.y + 64}
                    fill="#94a3b8"
                    fontSize="10"
                    fontFamily="'Share Tech Mono', monospace"
                  >
                    🌿 {room.carbonEmission.toFixed(1)} kg/hr
                  </text>

                  {/* Temperature */}
                  <text
                    x={room.x + room.width - 50}
                    y={room.y + 22}
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="'Share Tech Mono', monospace"
                    textAnchor="end"
                  >
                    {room.temperature}°C
                  </text>

                  {/* Occupancy bar */}
                  <rect
                    x={room.x + 14}
                    y={room.y + room.height - 20}
                    width={room.width - 28}
                    height={4}
                    rx={2}
                    fill="rgba(0,240,255,0.08)"
                  />
                  <rect
                    x={room.x + 14}
                    y={room.y + room.height - 20}
                    width={(room.width - 28) * (room.occupancy / room.maxOccupancy)}
                    height={4}
                    rx={2}
                    fill={emColor}
                    opacity={0.6}
                  />
                  <text
                    x={room.x + room.width - 14}
                    y={room.y + room.height - 12}
                    fill="#64748b"
                    fontSize="8"
                    fontFamily="'Share Tech Mono', monospace"
                    textAnchor="end"
                  >
                    {room.occupancy}/{room.maxOccupancy}
                  </text>

                  {/* Live pulse dot */}
                  <circle
                    cx={room.x + room.width - 16}
                    cy={room.y + 44}
                    r={4}
                    fill={room.devices.some(d => d.status === 'critical') ? '#ff3366' :
                          room.devices.some(d => d.status === 'warning') ? '#ffcc00' : '#00ff88'}
                  >
                    <animate
                      attributeName="opacity"
                      values="1;0.3;1"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              );
            })}

            {/* Energy flow lines between rooms */}
            <line x1="200" y1="70" x2="210" y2="70" stroke="rgba(0,240,255,0.15)" strokeWidth="1" strokeDasharray="4 4">
              <animate attributeName="stroke-dashoffset" values="0;-8" dur="1s" repeatCount="indefinite" />
            </line>
          </svg>

          {/* Tooltip */}
          <AnimatePresence>
            {hoveredRoom && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="room-tooltip glass-card p-4"
                style={{
                  left: tooltipPos.x,
                  top: tooltipPos.y,
                  border: `1px solid ${getEmissionColor(hoveredRoom.emissionLevel)}33`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{getRoomIcon(hoveredRoom.type)}</span>
                  <span
                    className="text-xs font-bold tracking-wider uppercase"
                    style={{ fontFamily: 'var(--font-display)', color: getEmissionColor(hoveredRoom.emissionLevel) }}
                  >
                    {hoveredRoom.name}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="flex items-center gap-1">
                    <Zap size={10} className="text-cyan-400" />
                    <span className="text-slate-400">{hoveredRoom.powerConsumption.toFixed(1)} kW</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Leaf size={10} className="text-green-400" />
                    <span className="text-slate-400">{hoveredRoom.carbonEmission.toFixed(1)} kg/hr</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Thermometer size={10} className="text-orange-400" />
                    <span className="text-slate-400">{hoveredRoom.temperature}°C</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={10} className="text-purple-400" />
                    <span className="text-slate-400">{hoveredRoom.occupancy}/{hoveredRoom.maxOccupancy}</span>
                  </div>
                </div>
                <div className="mt-2 pt-2 border-t border-cyan-900/20 text-[9px] text-slate-600">
                  {hoveredRoom.devices.length} devices • Click to expand
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Room Detail Panel */}
      <AnimatePresence>
        {selectedRoom && (
          <RoomDetail room={selectedRoom} onClose={() => setSelectedRoom(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
