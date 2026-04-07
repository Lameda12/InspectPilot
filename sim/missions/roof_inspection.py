from __future__ import annotations

import random
from datetime import datetime, timezone
from typing import Any

ZONES = [
    ("north_edge", 37.4222, -122.0840),
    ("east_edge", 37.4219, -122.0837),
    ("south_edge", 37.4216, -122.0840),
    ("west_edge", 37.4219, -122.0843),
    ("center", 37.4219, -122.0840),
    ("northwest_corner", 37.4222, -122.0843),
]
ANOMALY_TYPES = ["surface_crack", "membrane_blister", "debris_accumulation"]
SEVERITIES = ["low", "medium", "high"]


def build_run() -> dict[str, Any]:
    zones = ZONES[:]
    if random.randint(1, 5) == 1:
        zones.pop(random.randrange(0, 4))

    waypoint_count = random.randint(4, min(6, len(zones)))
    selected = random.sample(zones, k=waypoint_count)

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
                "lat": round(lat + random.uniform(-0.00012, 0.00012), 6),
                "lon": round(lon + random.uniform(-0.00012, 0.00012), 6),
                "alt_m": random.randint(22, 26),
            }
        )
        telemetry.append(
            {
                "t_sec": elapsed,
                "battery_pct": max(battery, 40),
                "speed_mps": round(random.uniform(3.8, 5.2), 1),
            }
        )

    anomalies: list[dict[str, Any]] = []
    for idx in range(random.randint(0, 3)):
        zone_id = random.choice([w["zone_id"] for w in waypoints])
        severity = random.choices(SEVERITIES, weights=[0.45, 0.25, 0.30], k=1)[0]
        anomalies.append(
            {
                "id": f"A-{idx + 1:03d}",
                "zone_id": zone_id,
                "severity": severity,
                "label": random.choice(ANOMALY_TYPES),
            }
        )

    return {
        "mission_id": f"mission_roof_{random.randint(100, 999)}",
        "started_at": datetime.now(timezone.utc).isoformat(),
        "waypoints": waypoints,
        "telemetry": telemetry,
        "anomalies": anomalies,
    }
