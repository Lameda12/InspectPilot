# InspectPilot Product Upgrade — Design Spec
_2026-04-07_

## Problem

The current build is a dev debug page, not a product. The sim generates the same static fake data on every run. The UI is flat inline-styled cards with no hierarchy, no dark theme, no spatial sense of what an inspection actually is. It reads like a homework assignment, not something a YC company ships.

## Goal

Upgrade InspectPilot into a dual-mode product:
1. **Operator tool** — dark, information-dense, fast to scan. Something a field engineer would actually use.
2. **Investor demo** — the mission selector is the hero moment. Opens to three structures, pick one, run it, see results. The story is immediate.

## Parallel Work Split

Two agents work simultaneously with zero file overlap.

### Claude — UI/Product Layer

**Owns:**
- `dashboard/app/page.tsx` → mission selector landing
- `dashboard/app/results/page.tsx` → new results page
- `dashboard/app/globals.css` → design system tokens
- `dashboard/app/layout.tsx` → root layout with dark bg
- `dashboard/components/` → all components rebuilt
- `dashboard/lib/types.ts` → extend with `MissionProfile`

**Does not touch:** `sim/`, `dashboard/app/api/`

### Codex — Sim/Data Layer

**Owns:**
- `sim/main.py` → parameterized by profile
- `sim/missions/roof_inspection.py` → randomized variance
- `sim/missions/bridge_inspection.py` → new profile
- `sim/missions/solar_farm_inspection.py` → new profile
- `sim/scoring/metrics.py` → unchanged
- `dashboard/app/api/run-mission/route.ts` → accept `?profile=` param

**Does not touch:** `dashboard/app/`, `dashboard/components/`, `dashboard/lib/`

### Shared Contract

```typescript
type MissionProfile = "roof" | "bridge" | "solar_farm"
```

`MissionRunWithMetrics` shape is unchanged. The API route accepts `?profile=roof|bridge|solar_farm` and writes the result to `sim/data/latest_<profile>_run.json`. The UI reads from the same path pattern.

---

## Design System

Single `dashboard/app/globals.css` with CSS custom properties. No Tailwind — avoids config churn.

```css
:root {
  --bg: #0a0b0d;
  --surface: #13151a;
  --surface-raised: #1a1d24;
  --border: #1e2228;
  --text-primary: #f0f2f5;
  --text-muted: #8b949e;
  --accent: #2563eb;
  --accent-muted: #1d4ed833;
  --green: #16a34a;
  --green-muted: #16a34a22;
  --yellow: #ca8a04;
  --yellow-muted: #ca8a0422;
  --red: #dc2626;
  --red-muted: #dc262622;
  --radius: 10px;
  --radius-sm: 6px;
}
```

Dark theme is not aesthetic — it's correct for an ops tool used in field conditions.

---

## Page 1: Mission Selector (`/`)

### Layout

Full-page centered vertically and horizontally. Header at top:
- `InspectPilot` wordmark (left)
- Subtitle: `AI-assisted drone inspection` (muted, right)

Below: three cards in a horizontal row, wrapping on mobile.

### Mission Cards

Each card (`~300px` wide):
- SVG icon representing the structure (building for roof, bridge arch for bridge, grid for solar)
- **Bold structure name** (`Roof`, `Bridge`, `Solar Farm`)
- One-line description (e.g., "Flat or pitched roof surface inspection")
- "Last run: [timestamp]" or "Never inspected" in muted text
- `Run Inspection →` button (full-width, accent blue)

On click: POST `/api/run-mission?profile=X`, then navigate to `/results?profile=X`.

### State

Button shows `Running...` (disabled) while the API call is in flight. No spinner library — CSS opacity pulse on the button text is sufficient.

---

## Page 2: Mission Results (`/results?profile=X`)

### Top Bar

Full-width bar:
- Left: structure name + profile badge (pill, accent color)
- Right: timestamp + status pill (`Healthy` / `Risk` / `Critical` with color)

### AI Verdict Block

Full-width card, left-bordered with accent color. Contains a single paragraph — 3 sentences, deterministically composed from metrics:

```
[Structure] inspection completed at [coverage]% coverage.
[anomaly summary sentence].
[action sentence based on missed zones and coverage].
```

Example: *"Bridge inspection completed at 94% coverage. One medium-severity crack detected at pier_north — maintenance review recommended within 24 hours. No missed zones; re-flight not required."*

This is not LLM-generated. It's a template function in `lib/verdict.ts`.

### Metrics Row

Four cards in a row:

| Metric | Value display | Sub-line |
|---|---|---|
| Coverage | `94%` | `above 90% threshold ✓` or `below threshold ✗` |
| Flight Time | `38s` | `within normal range` |
| Anomalies | `1` | `1 medium, 0 high` |
| Missed Zones | `0` | `none` or list of zone IDs |

### Priority Actions

Same logic as existing `getPriorityActions()`. Redesigned as a vertical list:
- Colored badge: `P1` (red), `P2` (yellow), `P3` (muted)
- Action text beside it
- No `<ol>` — custom flex rows

### Anomaly Table

Columns: Severity | Zone | Type | ID

Severity cell: colored dot + label text (`● High`, `● Medium`, `● Low`)
Sorted: high → medium → low by default.
Empty state: "No anomalies detected in this mission."

### Back Navigation

Top-left back arrow link `← All Missions` → returns to `/`.

---

## Sim Profiles (Codex scope)

### Roof Inspection
- 4–6 waypoints across roof zones
- Anomaly types: `surface_crack`, `membrane_blister`, `debris_accumulation`
- Randomized: anomaly count (0–3), severity mix, 1 in 5 chance of a missed zone

### Bridge Inspection
- 6–8 waypoints: deck, piers, abutments, expansion joints
- Anomaly types: `structural_crack`, `spalling`, `corrosion`, `joint_gap`
- Randomized: anomaly count (1–4), higher severity baseline (bridges are higher risk)

### Solar Farm
- 8–12 waypoints in a grid pattern
- Anomaly types: `panel_crack`, `soiling`, `hotspot`, `wiring_fault`
- Randomized: anomaly count (0–5), low severity baseline (most issues are soiling)

### Data file convention
Each profile writes to: `sim/data/latest_<profile>_run.json`
e.g. `latest_roof_run.json`, `latest_bridge_run.json`, `latest_solar_farm_run.json`

---

## API Contract

### `POST /api/run-mission?profile=roof|bridge|solar_farm`

Runs `python sim/main.py --profile <profile>` as a subprocess.
Returns `{ ok: true }` on success, `{ ok: false, error: string }` on failure.
The UI then fetches the results page — it does not return the run data directly.

### `GET /api/latest-run?profile=roof|bridge|solar_farm`

Reads `sim/data/latest_<profile>_run.json`, computes metrics via inline logic (mirrors `metrics.py`), returns `MissionRunWithMetrics`.

---

## File Map (after implementation)

```
dashboard/
  app/
    globals.css          ← NEW: design tokens
    layout.tsx           ← UPDATED: dark bg, font
    page.tsx             ← REWRITTEN: mission selector
    results/
      page.tsx           ← NEW: mission results
    api/
      run-mission/
        route.ts         ← UPDATED: accepts profile param
      latest-run/
        route.ts         ← NEW: serve latest run JSON
  components/
    mission-card.tsx     ← NEW
    verdict-block.tsx    ← NEW
    metric-card.tsx      ← REWRITTEN
    anomaly-table.tsx    ← REWRITTEN
    priority-actions.tsx ← REWRITTEN
    status-pill.tsx      ← NEW
  lib/
    types.ts             ← UPDATED: add MissionProfile
    verdict.ts           ← NEW: template function
    load-run.ts          ← UPDATED: accepts profile param

sim/
  main.py                ← UPDATED: --profile CLI arg
  missions/
    roof_inspection.py   ← UPDATED: randomized
    bridge_inspection.py ← NEW
    solar_farm_inspection.py ← NEW
  scoring/
    metrics.py           ← UNCHANGED
```

---

## Success Criteria

- Opening `/` shows three mission cards — the product story is immediate
- Each "Run Inspection" produces a different result on repeat runs
- `/results` reads like an ops report, not a dashboard
- No external UI libraries added (no shadcn, no Tailwind, no Framer)
- All existing TypeScript types extended, not broken
- Both agents' work integrates without merge conflicts
