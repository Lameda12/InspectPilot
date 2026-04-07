import { readFile } from "node:fs/promises";
import path from "node:path";

import { NextRequest, NextResponse } from "next/server";

type Profile = "roof" | "bridge" | "solar_farm";

const VALID_PROFILES = new Set<Profile>(["roof", "bridge", "solar_farm"]);
const MISSION_ZONES: Record<Profile, string[]> = {
  roof: ["north_edge", "east_edge", "south_edge", "west_edge"],
  bridge: ["deck_north", "deck_south", "pier_east", "pier_west", "abutment_north", "abutment_south"],
  solar_farm: ["row_A_panel_1", "row_A_panel_2", "row_B_panel_1", "row_B_panel_2", "row_C_panel_1", "row_C_panel_2"],
};

function computeMetrics(run: any, profile: Profile) {
  const zones = MISSION_ZONES[profile];
  const visited = new Set((run.waypoints ?? []).map((w: any) => w.zone_id));
  const covered = zones.filter((zone) => visited.has(zone)).length;
  const telemetry = run.telemetry ?? [];

  return {
    coverage_percent: Number(((covered / zones.length) * 100).toFixed(1)),
    missed_zones: zones.filter((zone) => !visited.has(zone)),
    flight_time_sec: telemetry.length ? telemetry[telemetry.length - 1].t_sec : 0,
    anomaly_count: (run.anomalies ?? []).length,
  };
}

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("profile") ?? "roof";
  if (!VALID_PROFILES.has(raw as Profile)) {
    return NextResponse.json({ error: "Invalid profile" }, { status: 400 });
  }
  const profile = raw as Profile;

  const preferredPath = path.join(process.cwd(), "sim", "data", `latest_${profile}_run.json`);
  const fallbackPath = path.join(process.cwd(), "..", "sim", "data", `latest_${profile}_run.json`);

  try {
    let jsonText: string;
    try {
      jsonText = await readFile(preferredPath, "utf-8");
    } catch {
      jsonText = await readFile(fallbackPath, "utf-8");
    }

    const run = JSON.parse(jsonText);
    return NextResponse.json({ ...run, metrics: computeMetrics(run, profile) });
  } catch {
    return NextResponse.json({ error: "No run found for this profile" }, { status: 404 });
  }
}
