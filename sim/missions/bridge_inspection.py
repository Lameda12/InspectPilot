from __future__ import annotations

import random
from datetime import datetime, timezone
from typing import Any

ZONES = [
    ("deck_north", 44.6492, -63.5754),
    ("deck_south", 44.6484, -63.5750),
    ("pier_east", 44.6489, -63.5747),
    ("pier_west", 44.6489, -63.5757),
    ("abutment_north", 44.6494, -63.5752),
    ("abutment_south", 44.6481, -63.5752),
    ("expansion_joint_1", 44.6490, -63.5751),
    ("expansion_joint_2", 44.6486, -63.5753),
]
ANOMALY_TYPES = ["structural_crack", "spalling", "corrosion", "joint_gap"]
SEVERITIES = ["low", "medium", "high"]


def build_run() -> dict[str, Any]:
    selected = random.sample(ZONES, k=random.randint(6, 8))

    waypoints: list[dict[str, Any]] = []
    telemetry: list[dict[str, Any]] = []
    battery = 100
    elapsed = 0

    for zone_id, lat, lon in selected:
        elapsed += random.randint(8, 13)
        battery -= random.randint(3, 5)
        waypoints.append(
            {
                "zone_id": zone_id,
                "lat": round(lat + random.uniform(-0.0002, 0.0002), 6),
                "lon": round(lon + random.uniform(-0.0002, 0.0002), 6),
                "alt_m": random.randint(18, 30),
            }
        )
        telemetry.append(
            {
                "t_sec": elapsed,
                "battery_pct": max(battery, 35),
                "speed_mps": round(random.uniform(3.8, 5.2), 1),
            }
        )

    while elapsed < 50:
        elapsed += 6
        telemetry.append(
            {
                "t_sec": elapsed,
                "battery_pct": max(telemetry[-1]["battery_pct"] - 2, 25),
                "speed_mps": round(random.uniform(3.8, 5.2), 1),
            }
        )
    if elapsed > 90:
        telemetry[-1]["t_sec"] = 90

    anomalies: list[dict[str, Any]] = []
    for idx in range(random.randint(1, 4)):
        zone_id = random.choice([w["zone_id"] for w in waypoints])
        severity = random.choices(SEVERITIES, weights=[0.4, 0.35, 0.25], k=1)[0]
        anomalies.append(
            {
                "id": f"B-{idx + 1:03d}",
                "zone_id": zone_id,
                "severity": severity,
                "label": random.choice(ANOMALY_TYPES),
            }
        )

    return {
        "mission_id": f"mission_bridge_{random.randint(100, 999)}",
        "started_at": datetime.now(timezone.utc).isoformat(),
        "waypoints": waypoints,
        "telemetry": telemetry,
        "anomalies": anomalies,
    }
