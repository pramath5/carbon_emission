// ===== THINGSPEAK API SERVICE =====
// Channel: ENERGY_METER (3383394)
// Sensor: LED Bulb Energy Meter

const CHANNEL_ID = '3383394';
const API_KEY = 'WZT0F9HDCJ1IXUG9';
const BASE_URL = `https://api.thingspeak.com/channels/${CHANNEL_ID}`;

// ===== TYPES =====
export interface ThingSpeakFeed {
  created_at: string;
  entry_id: number;
  field1: string | null; // Voltage (V)
  field2: string | null; // Current (A)
  field3: string | null; // Power (kW)
  field4: string | null; // Energy (kWh)
  field5: string | null; // CO₂ (kg)
}

export interface ThingSpeakResponse {
  channel: {
    id: number;
    name: string;
    field1: string;
    field2: string;
    field3: string;
    field4: string;
    field5: string;
    last_entry_id: number;
    updated_at: string;
  };
  feeds: ThingSpeakFeed[];
}

export interface SensorReading {
  timestamp: Date;
  entryId: number;
  voltage: number;   // V
  current: number;   // A
  power: number;     // kW
  energy: number;    // kWh
  co2: number;       // kg
}

export interface ConnectionStatus {
  connected: boolean;
  lastUpdate: Date | null;
  latency: number;   // ms
  entryId: number;
}

// ===== PARSER =====
const parseFeed = (feed: ThingSpeakFeed): SensorReading | null => {
  const voltage = parseFloat(feed.field1 || '');
  const current = parseFloat(feed.field2 || '');
  const power = parseFloat(feed.field3 || '');
  const energy = parseFloat(feed.field4 || '');
  const co2 = parseFloat(feed.field5 || '');

  // Skip entries with NaN values (sensor startup noise)
  if (isNaN(voltage) || isNaN(current) || isNaN(power) || isNaN(energy) || isNaN(co2)) {
    return null;
  }

  // Skip entries where voltage is anomalously high (sensor recalibration, e.g., 8.096V spikes)
  if (voltage > 5) {
    return null;
  }

  return {
    timestamp: new Date(feed.created_at),
    entryId: feed.entry_id,
    voltage,
    current,
    power,
    energy,
    co2,
  };
};

// ===== API METHODS =====
export const fetchLatestReading = async (): Promise<{ reading: SensorReading | null; latency: number }> => {
  const start = performance.now();
  try {
    const res = await fetch(`${BASE_URL}/feeds/last.json?api_key=${API_KEY}`);
    const latency = Math.round(performance.now() - start);
    const feed: ThingSpeakFeed = await res.json();
    return { reading: parseFeed(feed), latency };
  } catch (err) {
    console.error('ThingSpeak fetch error:', err);
    return { reading: null, latency: -1 };
  }
};

export const fetchRecentReadings = async (count = 60): Promise<SensorReading[]> => {
  try {
    const res = await fetch(`${BASE_URL}/feeds.json?api_key=${API_KEY}&results=${count}`);
    const data: ThingSpeakResponse = await res.json();
    return data.feeds
      .map(parseFeed)
      .filter((r): r is SensorReading => r !== null);
  } catch (err) {
    console.error('ThingSpeak fetch error:', err);
    return [];
  }
};

// ===== SMART UNIT FORMATTING =====
// Picks the best unit scale to make values human-readable

export interface FormattedValue {
  value: string;
  unit: string;
  raw: number;
}

export const formatVoltage = (v: number): FormattedValue => {
  if (v >= 1) return { value: v.toFixed(3), unit: 'V', raw: v };
  return { value: (v * 1000).toFixed(1), unit: 'mV', raw: v };
};

export const formatCurrent = (a: number): FormattedValue => {
  if (a >= 1) return { value: a.toFixed(3), unit: 'µA', raw: a };
  if (a >= 0.001) return { value: (a * 1000).toFixed(1), unit: 'µA', raw: a };
  return { value: (a * 1_000_000).toFixed(1), unit: 'µA', raw: a };
};

export const formatPower = (kw: number): FormattedValue => {
  const watts = kw * 1000;
  if (watts >= 1) return { value: watts.toFixed(2), unit: 'µW', raw: kw };
  if (watts >= 0.001) return { value: (watts * 1000).toFixed(2), unit: 'µW', raw: kw };
  return { value: (watts * 1_000_000).toFixed(2), unit: 'µW', raw: kw };
};

export const formatEnergy = (kwh: number): FormattedValue => {
  const wh = kwh * 1000;
  if (wh >= 1) return { value: wh.toFixed(4), unit: 'Wh', raw: kwh };
  if (wh >= 0.001) return { value: (wh * 1000).toFixed(4), unit: 'mWh', raw: kwh };
  return { value: (wh * 1_000_000).toFixed(2), unit: 'µWh', raw: kwh };
};

export const formatCO2 = (kg: number): FormattedValue => {
  const g = kg * 1000;
  if (g >= 1) return { value: g.toFixed(4), unit: 'g', raw: kg };
  if (g >= 0.001) return { value: (g * 1000).toFixed(4), unit: 'mg', raw: kg };
  return { value: (g * 1_000_000).toFixed(2), unit: 'µg', raw: kg };
};

export const formatTimestamp = (d: Date): string => {
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
};

export const timeAgo = (d: Date): string => {
  const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
  if (seconds < 5) return 'just now';
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
};
