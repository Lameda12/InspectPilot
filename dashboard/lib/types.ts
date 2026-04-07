export type MissionProfile = "roof" | "bridge" | "solar_farm";

export type ProfileMeta = {
  label: string;
  description: string;
  icon: "building" | "bridge" | "solar";
};

export const PROFILE_META: Record<MissionProfile, ProfileMeta> = {
  roof: { label: "Roof", description: "Flat or pitched roof surface inspection", icon: "building" },
  bridge: { label: "Bridge", description: "Structural inspection of deck, piers, and abutments", icon: "bridge" },
  solar_farm: { label: "Solar Farm", description: "Panel-by-panel grid inspection for faults and soiling", icon: "solar" },
};

export type Waypoint = {
  zone_id: string;
  lat: number;
  lon: number;
  alt_m: number;
};

export type TelemetryPoint = {
  t_sec: number;
  battery_pct: number;
  speed_mps: number;
};

export type Anomaly = {
  id: string;
  zone_id: string;
  severity: "low" | "medium" | "high";
  label: string;
};

export type MissionRun = {
  mission_id: string;
  started_at: string;
  waypoints: Waypoint[];
  telemetry: TelemetryPoint[];
  anomalies: Anomaly[];
};

export type RunMetrics = {
  coverage_percent: number;
  missed_zones: string[];
  flight_time_sec: number;
  anomaly_count: number;
};

export type MissionRunWithMetrics = MissionRun & {
  metrics: RunMetrics;
};
