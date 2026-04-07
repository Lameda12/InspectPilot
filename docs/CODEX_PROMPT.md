# Codex Task: InspectPilot Sim/Data Layer Upgrade

## Context

InspectPilot is a Next.js + Python project for AI-assisted drone inspection simulation.

Current state of the sim:
- `sim/main.py` generates one hardcoded fake run and writes `sim/data/latest_run.json`
- The run always has the same 4 waypoints, same 1 anomaly, same telemetry
- There is only one mission profile (roof)

**Your job:** Upgrade the sim to support 3 mission profiles with randomized variance per run, and update the API route to accept a `profile` parameter.

A separate agent is simultaneously upgrading the UI. You must not touch any file under `dashboard/app/` or `dashboard/components/` or `dashboard/lib/`. You own the sim and the API route only.

---

## Shared Contract (do not break this)

The UI agent depends on this type shape — do not change it:

```typescript
type MissionProfile = "roof" | "bridge" | "solar_farm"

type MissionRunWithMetrics = {
  mission_id: string
  started_at: string  // ISO8601
  waypoints: { zone_id: string; lat: number; lon: number; alt_m: number }[]
  telemetry: { t_sec: number; battery_pct: number; speed_mps: number }[]
  anomalies: { id: string; zone_id: string; severity: "low" | "medium" | "high"; label: string }[]
  metrics: {
    coverage_percent: number
    missed_zones: string[]
    flight_time_sec: number
    anomaly_count: number
  }
}
```

Each profile writes to: `sim/data/latest_<profile>_run.json`
- `latest_roof_run.json`
- `latest_bridge_run.json`
- `latest_solar_farm_run.json`

---

## Task 1: Update `sim/main.py`

Accept a `--profile` CLI argument. Default to `roof` if not provided.

```python
# Usage:
# python sim/main.py --profile roof
# python sim/main.py --profile bridge
# python sim/main.py --profile solar_farm
```

Import and call the correct mission module based on the profile. Write output to `sim/data/latest_<profile>_run.json`.

---

## Task 2: Update `sim/missions/roof_inspection.py`

Replace the hardcoded run with a randomized one. Each call to `build_run()` must produce a different result.

**Spec:**
- 4–6 waypoints across zones: `north_edge`, `east_edge`, `south_edge`, `west_edge`, optionally `center`, `northwest_corner`
- Use real-ish lat/lon near 37.4219, -122.0840, varying by ~0.0003 per zone
- Altitude: 22–26m randomized
- Anomaly types: `surface_crack`, `membrane_blister`, `debris_accumulation`
- Anomaly count: 0–3 (random)
- Severity mix: weighted toward low/medium (70% low/medium, 30% high)
- 1 in 5 chance of a missed zone (randomly skip one waypoint zone)
- Telemetry: one point per waypoint, battery drains 3–5% per step, speed 3.8–5.2 m/s random

---

## Task 3: Create `sim/missions/bridge_inspection.py`

New file. `build_run()` returns a dict matching `MissionRunWithMetrics` shape (without `metrics` — metrics are computed separately).

**Spec:**
- mission_id: `mission_bridge_<random 3-digit int>`
- 6–8 waypoints across zones: `deck_north`, `deck_south`, `pier_east`, `pier_west`, `abutment_north`, `abutment_south`, optionally `expansion_joint_1`, `expansion_joint_2`
- Lat/lon near 44.6488, -63.5752 (Halifax bridge area), vary by ~0.0004
- Altitude: 18–30m (varies more — different pier heights)
- Anomaly types: `structural_crack`, `spalling`, `corrosion`, `joint_gap`
- Anomaly count: 1–4 (bridges are higher risk — always at least 1)
- Severity: weighted toward medium/high (60% medium/high)
- Telemetry: same pattern as roof but longer flight (50–90s total)

---

## Task 4: Create `sim/missions/solar_farm_inspection.py`

New file. `build_run()` returns the same dict shape.

**Spec:**
- mission_id: `mission_solar_<random 3-digit int>`
- 8–12 waypoints in a grid: `row_A_panel_1` through `row_C_panel_4` (vary which ones are included)
- Lat/lon near 35.6762, -105.9563 (New Mexico solar area), vary by ~0.0006 per panel
- Altitude: 8–12m (low — solar panels are ground level)
- Anomaly types: `panel_crack`, `soiling`, `hotspot`, `wiring_fault`
- Anomaly count: 0–5 (most issues are minor soiling)
- Severity: weighted toward low (60% low, 30% medium, 10% high)
- Telemetry: longer flight (80–140s), faster speed (solar farms are large)

---

## Task 5: Update `dashboard/app/api/run-mission/route.ts`

Current file runs the Python sim without a profile argument. Update it to:

1. Read `profile` from the query string: `?profile=roof|bridge|solar_farm`
2. Default to `roof` if not provided
3. Validate: if profile is not one of the three values, return 400
4. Pass `--profile <profile>` to the Python subprocess call
5. Return `{ ok: true, profile }` on success

Do not change the subprocess invocation pattern — just add the `--profile` argument.

---

## Task 6: Create `dashboard/app/api/latest-run/route.ts`

New API route. Reads the latest run JSON for a profile, computes metrics inline, returns `MissionRunWithMetrics`.

```typescript
// GET /api/latest-run?profile=roof
// Returns MissionRunWithMetrics JSON
```

Metric computation mirrors `sim/scoring/metrics.py`:

```typescript
const MISSION_ZONES: Record<string, string[]> = {
  roof: ["north_edge", "east_edge", "south_edge", "west_edge"],
  bridge: ["deck_north", "deck_south", "pier_east", "pier_west", "abutment_north", "abutment_south"],
  solar_farm: ["row_A_panel_1", "row_A_panel_2", "row_B_panel_1", "row_B_panel_2", "row_C_panel_1", "row_C_panel_2"],
}
```

Coverage = (zones visited / total zones for profile) * 100.
Missed zones = zones in MISSION_ZONES[profile] not present in waypoints.
Flight time = last telemetry point `t_sec`.
Anomaly count = `anomalies.length`.

Read from: `sim/data/latest_<profile>_run.json`
Path resolution: use `path.join(process.cwd(), 'sim', 'data', \`latest_${profile}_run.json\`)`

Return 404 with `{ error: "No run found for this profile" }` if file does not exist.

---

## Constraints

- Do NOT touch `sim/scoring/metrics.py` — it is correct and unchanged
- Do NOT touch any file under `dashboard/app/page.tsx`, `dashboard/app/results/`, `dashboard/components/`, or `dashboard/lib/`
- Do NOT add any new Python dependencies — use only stdlib (`random`, `json`, `datetime`, `pathlib`, `argparse`)
- Do NOT add any new npm packages
- Keep all Python code clean and typed (use type hints)
- Each mission module must export a single `build_run() -> dict` function

---

## Expected Output

When done, confirm:
1. `python sim/main.py --profile roof` writes a different `latest_roof_run.json` on each call
2. `python sim/main.py --profile bridge` writes `latest_bridge_run.json`
3. `python sim/main.py --profile solar_farm` writes `latest_solar_farm_run.json`
4. `GET /api/latest-run?profile=bridge` returns valid `MissionRunWithMetrics` JSON
5. `POST /api/run-mission?profile=bridge` triggers the bridge sim and returns `{ ok: true, profile: "bridge" }`

Return a summary of every file you created or modified.
