from __future__ import annotations

import random
from datetime import datetime, timezone
from typing import Any

PANELS = [
    ("row_A_panel_1", 35.6768, -105.9571),
    ("row_A_panel_2", 35.6768, -105.9565),
    ("row_A_panel_3", 35.6768, -105.9559),
    ("row_A_panel_4", 35.6768, -105.9553),
    ("row_B_panel_1", 35.6762, -105.9571),
    ("row_B_panel_2", 35.6762, -105.9565),
    ("row_B_panel_3", 35.6762, -105.9559),
    ("row_B_panel_4", 35.6762, -105.9553),
    ("row_C_panel_1", 35.6756, -105.9571),
    ("row_C_panel_2", 35.6756, -105.9565),
    ("row_C_panel_3", 35.6756, -105.9559),
    ("row_C_panel_4", 35.6756, -105.9553),
]
ANOMALY_TYPES = ["panel_crack", "soiling", "hotspot", "wiring_fault"]
SEVERITIES = ["low", "medium", "high"]


def build_run() -> dict[str, Any]:
    selected = random.sample(PANELS, k=random.randint(8, 12))

    waypoints: list[dict[str, Any]] = []
    telemetry: list[dict[str, Any]] = []
    battery = 100
    elapsed = 0

    for zone_id, lat, lon in selected:
        elapsed += random.randint(8, 14)
        battery -= random.randint(3, 5)
        waypoints.append(
            {
                "zone_id": zone_id,
                "lat": round(lat + random.uniform(-0.0003, 0.0003), 6),
                "lon": round(lon + random.uniform(-0.0003, 0.0003), 6),
                "alt_m": random.randint(8, 12),
            }
        )
        telemetry.append(
            {
                "t_sec": elapsed,
                "battery_pct": max(battery, 20),
                "speed_mps": round(random.uniform(4.8, 6.3), 1),
            }
        )

    while elapsed < 80:
        elapsed += 8
        telemetry.append(
            {
                "t_sec": elapsed,
                "battery_pct": max(telemetry[-1]["battery_pct"] - 2, 15),
                "speed_mps": round(random.uniform(4.8, 6.3), 1),
            }
        )
    if elapsed > 140:
        telemetry[-1]["t_sec"] = 140

    anomalies: list[dict[str, Any]] = []
    for idx in range(random.randint(0, 5)):
        zone_id = random.choice([w["zone_id"] for w in waypoints])
        severity = random.choices(SEVERITIES, weights=[0.6, 0.3, 0.1], k=1)[0]
        anomalies.append(
            {
                "id": f"S-{idx + 1:03d}",
                "zone_id": zone_id,
                "severity": severity,
                "label": random.choice(ANOMALY_TYPES),
            }
        )

    return {
        "mission_id": f"mission_solar_{random.randint(100, 999)}",
        "started_at": datetime.now(timezone.utc).isoformat(),
        "waypoints": waypoints,
        "telemetry": telemetry,
        "anomalies": anomalies,
    }
