import type { Room, Device, Alert, AIInsight, EnergyDataPoint, SustainabilityMetrics, DepartmentAnalytics, EmissionLevel } from './types';

// ===== HELPER: Random in range =====
const rand = (min: number, max: number) => Math.random() * (max - min) + min;
const randInt = (min: number, max: number) => Math.floor(rand(min, max));

// ===== EMISSION LEVEL CALCULATOR =====
export const getEmissionLevel = (emission: number): EmissionLevel => {
  if (emission < 5) return 'low';
  if (emission < 15) return 'moderate';
  if (emission < 30) return 'high';
  return 'critical';
};

export const getEmissionColor = (level: EmissionLevel): string => {
  switch (level) {
    case 'low': return '#00ff88';
    case 'moderate': return '#ffcc00';
    case 'high': return '#ff8800';
    case 'critical': return '#ff3366';
  }
};

export const getEmissionBg = (level: EmissionLevel): string => {
  switch (level) {
    case 'low': return 'rgba(0, 255, 136, 0.12)';
    case 'moderate': return 'rgba(255, 204, 0, 0.12)';
    case 'high': return 'rgba(255, 136, 0, 0.12)';
    case 'critical': return 'rgba(255, 51, 102, 0.12)';
  }
};

// ===== DEVICE TEMPLATES =====
const deviceTemplates: Record<string, Partial<Device>[]> = {
  'ICU': [
    { name: 'Ventilator A', type: 'ventilator', powerConsumption: 0.8, carbonEmission: 0.32 },
    { name: 'Ventilator B', type: 'ventilator', powerConsumption: 0.75, carbonEmission: 0.3 },
    { name: 'Patient Monitor 1', type: 'monitor', powerConsumption: 0.15, carbonEmission: 0.06 },
    { name: 'Patient Monitor 2', type: 'monitor', powerConsumption: 0.15, carbonEmission: 0.06 },
    { name: 'Infusion Pump', type: 'pump', powerConsumption: 0.05, carbonEmission: 0.02 },
    { name: 'ICU Lighting', type: 'lighting', powerConsumption: 1.2, carbonEmission: 0.48 },
    { name: 'HVAC Unit', type: 'hvac', powerConsumption: 3.5, carbonEmission: 1.4 },
    { name: 'Oxygen System', type: 'oxygen', powerConsumption: 1.8, carbonEmission: 0.72 },
  ],
  'Operation Theater': [
    { name: 'Surgical Light', type: 'lighting', powerConsumption: 2.0, carbonEmission: 0.8 },
    { name: 'Anesthesia Machine', type: 'anesthesia', powerConsumption: 1.5, carbonEmission: 0.6 },
    { name: 'Electrosurgical Unit', type: 'surgical', powerConsumption: 1.2, carbonEmission: 0.48 },
    { name: 'Patient Monitor', type: 'monitor', powerConsumption: 0.2, carbonEmission: 0.08 },
    { name: 'HVAC Laminar Flow', type: 'hvac', powerConsumption: 5.0, carbonEmission: 2.0 },
    { name: 'Operating Table', type: 'equipment', powerConsumption: 0.3, carbonEmission: 0.12 },
  ],
  'Lab': [
    { name: 'Centrifuge', type: 'centrifuge', powerConsumption: 0.6, carbonEmission: 0.24 },
    { name: 'Microscope System', type: 'microscope', powerConsumption: 0.3, carbonEmission: 0.12 },
    { name: 'Refrigerator', type: 'refrigeration', powerConsumption: 2.5, carbonEmission: 1.0 },
    { name: 'Lab Lighting', type: 'lighting', powerConsumption: 0.8, carbonEmission: 0.32 },
    { name: 'Fume Hood', type: 'ventilation', powerConsumption: 3.0, carbonEmission: 1.2 },
    { name: 'Autoclave', type: 'sterilizer', powerConsumption: 4.0, carbonEmission: 1.6 },
  ],
  'Emergency': [
    { name: 'Defibrillator', type: 'defibrillator', powerConsumption: 0.5, carbonEmission: 0.2 },
    { name: 'X-Ray Machine', type: 'xray', powerConsumption: 8.0, carbonEmission: 3.2 },
    { name: 'Emergency Lighting', type: 'lighting', powerConsumption: 1.5, carbonEmission: 0.6 },
    { name: 'Suction Unit', type: 'suction', powerConsumption: 0.3, carbonEmission: 0.12 },
    { name: 'HVAC System', type: 'hvac', powerConsumption: 4.0, carbonEmission: 1.6 },
    { name: 'Patient Monitors', type: 'monitor', powerConsumption: 0.4, carbonEmission: 0.16 },
  ],
  'Ward': [
    { name: 'Ward Lighting', type: 'lighting', powerConsumption: 1.0, carbonEmission: 0.4 },
    { name: 'Air Conditioning', type: 'hvac', powerConsumption: 3.0, carbonEmission: 1.2 },
    { name: 'Patient Monitors', type: 'monitor', powerConsumption: 0.3, carbonEmission: 0.12 },
    { name: 'Nurse Call System', type: 'comm', powerConsumption: 0.1, carbonEmission: 0.04 },
  ],
  'MRI Suite': [
    { name: 'MRI Scanner', type: 'mri', powerConsumption: 35.0, carbonEmission: 14.0 },
    { name: 'Cooling System', type: 'cooling', powerConsumption: 8.0, carbonEmission: 3.2 },
    { name: 'Control Console', type: 'computer', powerConsumption: 0.5, carbonEmission: 0.2 },
    { name: 'Room Lighting', type: 'lighting', powerConsumption: 0.6, carbonEmission: 0.24 },
    { name: 'HVAC', type: 'hvac', powerConsumption: 4.0, carbonEmission: 1.6 },
  ],
  'Server Room': [
    { name: 'Server Rack A', type: 'server', powerConsumption: 8.0, carbonEmission: 3.2 },
    { name: 'Server Rack B', type: 'server', powerConsumption: 7.5, carbonEmission: 3.0 },
    { name: 'UPS System', type: 'ups', powerConsumption: 2.0, carbonEmission: 0.8 },
    { name: 'Precision Cooling', type: 'cooling', powerConsumption: 12.0, carbonEmission: 4.8 },
    { name: 'Network Switches', type: 'network', powerConsumption: 1.5, carbonEmission: 0.6 },
  ],
  'Waiting Area': [
    { name: 'Ambient Lighting', type: 'lighting', powerConsumption: 0.8, carbonEmission: 0.32 },
    { name: 'Display Screens', type: 'display', powerConsumption: 0.4, carbonEmission: 0.16 },
    { name: 'Air Conditioning', type: 'hvac', powerConsumption: 2.5, carbonEmission: 1.0 },
  ],
  'Pharmacy': [
    { name: 'Medicine Refrigerator', type: 'refrigeration', powerConsumption: 3.0, carbonEmission: 1.2 },
    { name: 'Lighting', type: 'lighting', powerConsumption: 0.6, carbonEmission: 0.24 },
    { name: 'Computer System', type: 'computer', powerConsumption: 0.3, carbonEmission: 0.12 },
    { name: 'HVAC', type: 'hvac', powerConsumption: 2.0, carbonEmission: 0.8 },
  ],
};

// ===== BUILD DEVICES =====
const buildDevices = (roomType: string): Device[] => {
  const templates = deviceTemplates[roomType] || deviceTemplates['Ward'];
  return templates.map((t, i) => {
    const variance = rand(0.8, 1.2);
    const status: Device['status'] = Math.random() > 0.92 ? 'warning' : Math.random() > 0.97 ? 'critical' : 'online';
    return {
      id: `${roomType}-device-${i}`,
      name: t.name!,
      type: t.type!,
      powerConsumption: +(t.powerConsumption! * variance).toFixed(2),
      carbonEmission: +(t.carbonEmission! * variance).toFixed(2),
      status,
      uptime: +(rand(94, 100)).toFixed(1),
      efficiency: +(rand(78, 99)).toFixed(1),
    };
  });
};

// ===== HOSPITAL FLOOR LAYOUT =====
export const generateHospitalRooms = (): Room[] => {
  const rooms: Room[] = [
    // Row 1: Top
    { id: 'icu-1', name: 'ICU - Bay 1', type: 'ICU', floor: 1, x: 0, y: 0, width: 200, height: 140, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 21, occupancy: 4, maxOccupancy: 6, devices: [] },
    { id: 'icu-2', name: 'ICU - Bay 2', type: 'ICU', floor: 1, x: 210, y: 0, width: 200, height: 140, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 21.5, occupancy: 5, maxOccupancy: 6, devices: [] },
    { id: 'ot-1', name: 'Operation Theater 1', type: 'Operation Theater', floor: 1, x: 420, y: 0, width: 220, height: 140, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 19, occupancy: 8, maxOccupancy: 12, devices: [] },
    { id: 'ot-2', name: 'Operation Theater 2', type: 'Operation Theater', floor: 1, x: 650, y: 0, width: 220, height: 140, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 18.5, occupancy: 6, maxOccupancy: 12, devices: [] },
    { id: 'mri', name: 'MRI Suite', type: 'MRI Suite', floor: 1, x: 880, y: 0, width: 200, height: 140, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 20, occupancy: 3, maxOccupancy: 5, devices: [] },

    // Row 2: Middle
    { id: 'er', name: 'Emergency Room', type: 'Emergency', floor: 1, x: 0, y: 155, width: 260, height: 150, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 22, occupancy: 15, maxOccupancy: 25, devices: [] },
    { id: 'lab', name: 'Pathology Lab', type: 'Lab', floor: 1, x: 270, y: 155, width: 200, height: 150, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 20, occupancy: 6, maxOccupancy: 10, devices: [] },
    { id: 'pharmacy', name: 'Pharmacy', type: 'Pharmacy', floor: 1, x: 480, y: 155, width: 160, height: 150, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 20, occupancy: 4, maxOccupancy: 8, devices: [] },
    { id: 'server', name: 'Server Room', type: 'Server Room', floor: 1, x: 650, y: 155, width: 180, height: 150, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 18, occupancy: 2, maxOccupancy: 4, devices: [] },
    { id: 'waiting', name: 'Main Waiting Area', type: 'Waiting Area', floor: 1, x: 840, y: 155, width: 240, height: 150, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 23, occupancy: 30, maxOccupancy: 60, devices: [] },

    // Row 3: Bottom
    { id: 'ward-a', name: 'Ward A - General', type: 'Ward', floor: 1, x: 0, y: 320, width: 270, height: 130, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 23, occupancy: 18, maxOccupancy: 24, devices: [] },
    { id: 'ward-b', name: 'Ward B - Pediatric', type: 'Ward', floor: 1, x: 280, y: 320, width: 250, height: 130, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 23.5, occupancy: 12, maxOccupancy: 20, devices: [] },
    { id: 'ward-c', name: 'Ward C - Cardiac', type: 'Ward', floor: 1, x: 540, y: 320, width: 250, height: 130, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 22, occupancy: 14, maxOccupancy: 20, devices: [] },
    { id: 'ward-d', name: 'Ward D - Maternity', type: 'Ward', floor: 1, x: 800, y: 320, width: 280, height: 130, powerConsumption: 0, carbonEmission: 0, emissionLevel: 'low', temperature: 24, occupancy: 10, maxOccupancy: 16, devices: [] },
  ];

  // Populate devices and calculate power/emissions
  return rooms.map(room => {
    const devices = buildDevices(room.type);
    const totalPower = devices.reduce((sum, d) => sum + d.powerConsumption, 0);
    const totalEmission = devices.reduce((sum, d) => sum + d.carbonEmission, 0);
    return {
      ...room,
      devices,
      powerConsumption: +totalPower.toFixed(2),
      carbonEmission: +totalEmission.toFixed(2),
      emissionLevel: getEmissionLevel(totalEmission),
    };
  });
};

// ===== GENERATE ENERGY TIME SERIES =====
export const generateEnergyData = (): EnergyDataPoint[] => {
  const data: EnergyDataPoint[] = [];
  for (let h = 0; h < 24; h++) {
    const hour = h.toString().padStart(2, '0') + ':00';
    const basePower = 180 + Math.sin(h / 24 * Math.PI * 2 - Math.PI / 2) * 60;
    const noise = rand(-10, 10);
    data.push({
      time: hour,
      power: +(basePower + noise).toFixed(1),
      carbon: +((basePower + noise) * 0.4).toFixed(1),
      renewable: +(rand(15, 35)).toFixed(1),
    });
  }
  return data;
};

// ===== GENERATE ALERTS =====
export const generateAlerts = (): Alert[] => [
  { id: 'a1', type: 'critical', title: 'MRI Power Surge', message: 'MRI Scanner drawing 42kW — 20% above threshold. Cooling system under stress.', timestamp: new Date(Date.now() - 120000), department: 'Radiology', resolved: false },
  { id: 'a2', type: 'warning', title: 'Ward B HVAC Anomaly', message: 'Pediatric ward HVAC consuming 35% more energy than baseline schedule.', timestamp: new Date(Date.now() - 300000), department: 'Pediatric Ward', resolved: false },
  { id: 'a3', type: 'warning', title: 'Server Room Temperature', message: 'Server room temperature rising to 26°C. Cooling capacity at 89%.', timestamp: new Date(Date.now() - 600000), department: 'IT Infrastructure', resolved: false },
  { id: 'a4', type: 'info', title: 'Solar Panel Optimization', message: 'Solar output increased by 8% after panel angle adjustment.', timestamp: new Date(Date.now() - 900000), department: 'Facilities', resolved: true },
  { id: 'a5', type: 'critical', title: 'Emergency Generator Test', message: 'Backup generator fuel level at 32%. Refuel required within 48 hours.', timestamp: new Date(Date.now() - 1800000), department: 'Facilities', resolved: false },
  { id: 'a6', type: 'info', title: 'Carbon Target Met', message: 'Weekly carbon emission target achieved — 12% below budget.', timestamp: new Date(Date.now() - 3600000), department: 'Sustainability', resolved: true },
];

// ===== AI INSIGHTS =====
export const generateAIInsights = (): AIInsight[] => [
  { id: 'ai1', category: 'optimization', title: 'Reduce ICU Lighting by 12%', description: 'Analysis shows ICU ambient lighting exceeds clinical requirements during night shifts. Dimming by 12% saves 2.4 kWh/day.', impact: 'Save 876 kWh/year', confidence: 94, icon: 'lightbulb' },
  { id: 'ai2', category: 'warning', title: 'Ventilation Abnormal Power Draw', description: 'Ward C ventilation system drawing 28% above baseline. Filter blockage probability: 78%.', impact: 'Prevent 15% energy waste', confidence: 89, icon: 'wind' },
  { id: 'ai3', category: 'prediction', title: 'Carbon Spike — Ward B (Tomorrow)', description: 'Based on occupancy forecast and weather data, Ward B expected to see 23% carbon increase at 14:00.', impact: 'Preemptive load shifting', confidence: 87, icon: 'trending-up' },
  { id: 'ai4', category: 'schedule', title: 'Optimal Energy Schedule', description: 'AI-generated schedule reduces peak demand by shifting non-critical loads to off-peak hours (22:00–06:00).', impact: 'Save $1,240/month', confidence: 96, icon: 'calendar' },
  { id: 'ai5', category: 'optimization', title: 'MRI Cooldown Optimization', description: 'MRI cooling can be reduced by 15% between scans without affecting magnet stability.', impact: 'Save 4,380 kWh/year', confidence: 91, icon: 'snowflake' },
  { id: 'ai6', category: 'prediction', title: 'HVAC Maintenance Alert', description: 'OT-1 HVAC efficiency trending down 0.8% daily. Predicted failure in 18 days without maintenance.', impact: 'Avoid $8,500 repair cost', confidence: 85, icon: 'wrench' },
];

// ===== SUSTAINABILITY METRICS =====
export const getSustainabilityMetrics = (): SustainabilityMetrics => ({
  score: 78,
  carbonReduction: 23.5,
  renewablePercentage: 31,
  efficiencyGain: 14.2,
  treesEquivalent: 1247,
  costSavings: 42800,
});

// ===== DEPARTMENT ANALYTICS =====
export const getDepartmentAnalytics = (): DepartmentAnalytics[] => [
  { name: 'ICU', power: 48.2, carbon: 19.3, efficiency: 87, color: '#00f0ff' },
  { name: 'Surgery', power: 62.5, carbon: 25.0, efficiency: 82, color: '#8b5cf6' },
  { name: 'Radiology', power: 85.3, carbon: 34.1, efficiency: 75, color: '#ff8800' },
  { name: 'Emergency', power: 38.6, carbon: 15.4, efficiency: 90, color: '#00ff88' },
  { name: 'Wards', power: 55.0, carbon: 22.0, efficiency: 85, color: '#ffcc00' },
  { name: 'Labs', power: 28.4, carbon: 11.4, efficiency: 88, color: '#ff3366' },
  { name: 'IT/Server', power: 31.0, carbon: 12.4, efficiency: 79, color: '#0066ff' },
  { name: 'Pharmacy', power: 12.8, carbon: 5.1, efficiency: 93, color: '#22d3ee' },
];

// ===== SIMULATE LIVE UPDATE (mutate values slightly) =====
export const simulateLiveUpdate = (rooms: Room[]): Room[] => {
  return rooms.map(room => {
    const devices = room.devices.map(d => ({
      ...d,
      powerConsumption: +(d.powerConsumption * rand(0.95, 1.05)).toFixed(2),
      carbonEmission: +(d.carbonEmission * rand(0.95, 1.05)).toFixed(2),
    }));
    const totalPower = devices.reduce((sum, d) => sum + d.powerConsumption, 0);
    const totalEmission = devices.reduce((sum, d) => sum + d.carbonEmission, 0);
    return {
      ...room,
      devices,
      powerConsumption: +totalPower.toFixed(2),
      carbonEmission: +totalEmission.toFixed(2),
      emissionLevel: getEmissionLevel(totalEmission),
      temperature: +(room.temperature + rand(-0.3, 0.3)).toFixed(1),
    };
  });
};
