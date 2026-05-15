// ===== EMISSION LEVELS =====
export type EmissionLevel = 'low' | 'moderate' | 'high' | 'critical';

// ===== DEVICE =====
export interface Device {
  id: string;
  name: string;
  type: string;
  powerConsumption: number; // kW
  carbonEmission: number; // kg CO₂/hr
  status: 'online' | 'offline' | 'warning' | 'critical';
  uptime: number; // percentage
  efficiency: number; // percentage
}

// ===== ROOM =====
export interface Room {
  id: string;
  name: string;
  type: string;
  floor: number;
  x: number;
  y: number;
  width: number;
  height: number;
  powerConsumption: number;
  carbonEmission: number;
  emissionLevel: EmissionLevel;
  temperature: number;
  occupancy: number;
  maxOccupancy: number;
  devices: Device[];
}

// ===== DEPARTMENT =====
export interface Department {
  id: string;
  name: string;
  rooms: Room[];
  totalPower: number;
  totalEmission: number;
  efficiency: number;
}

// ===== ALERT =====
export interface Alert {
  id: string;
  type: 'warning' | 'critical' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  department: string;
  resolved: boolean;
}

// ===== AI INSIGHT =====
export interface AIInsight {
  id: string;
  category: 'optimization' | 'warning' | 'prediction' | 'schedule';
  title: string;
  description: string;
  impact: string;
  confidence: number;
  icon: string;
}

// ===== ENERGY DATA POINT =====
export interface EnergyDataPoint {
  time: string;
  power: number;
  carbon: number;
  renewable: number;
}

// ===== SUSTAINABILITY METRICS =====
export interface SustainabilityMetrics {
  score: number;
  carbonReduction: number;
  renewablePercentage: number;
  efficiencyGain: number;
  treesEquivalent: number;
  costSavings: number;
}

// ===== NAV ITEM =====
export interface NavItem {
  id: string;
  label: string;
  icon: string;
}

// ===== DEPARTMENT ANALYTICS =====
export interface DepartmentAnalytics {
  name: string;
  power: number;
  carbon: number;
  efficiency: number;
  color: string;
}
