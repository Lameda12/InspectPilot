import { readFile } from "node:fs/promises";
import path from "node:path";

import type { MissionProfile, MissionRun, MissionRunWithMetrics } from "./types";

const MISSION_ZONES: Record<MissionProfile, string[]> = {
  roof: ["north_edge", "east_edge", "south_edge", "west_edge"],
  bridge: ["deck_north", "deck_south", "pier_east", "pier_west", "abutment_north", "abutment_south"],
  solar_farm: ["row_A_panel_1", "row_A_panel_2", "row_B_panel_1", "row_B_panel_2", "row_C_panel_1", "row_C_panel_2"],
};

function computeMetrics(run: MissionRun, profile: MissionProfile) {
  const zones = MISSION_ZONES[profile];
  const waypointZones = new Set(run.waypoints.map((w) => w.zone_id));
  const coveredZones = zones.filter((z) => waypointZones.has(z)).length;
  const flightTime = run.telemetry.length ? run.telemetry[run.telemetry.length - 1].t_sec : 0;

  return {
    coverage_percent: Number(((coveredZones / zones.length) * 100).toFixed(1)),
    missed_zones: zones.filter((z) => !waypointZones.has(z)),
    flight_time_sec: flightTime,
    anomaly_count: run.anomalies.length,
  };
}

export async function loadLatestRun(profile: MissionProfile): Promise<MissionRunWithMetrics | null> {
  const runPath = path.join(process.cwd(), "..", "sim", "data", `latest_${profile}_run.json`);
  try {
    const raw = await readFile(runPath, "utf-8");
    const run = JSON.parse(raw) as MissionRun;
    return { ...run, metrics: computeMetrics(run, profile) };
  } catch {
    return null;
  }
}
