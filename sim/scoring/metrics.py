import json
from pathlib import Path


# Fixed mission zones for the MVP roof inspection.
MISSION_ZONES = ["north_edge", "east_edge", "south_edge", "west_edge"]


def compute_metrics(run: dict) -> dict:
    waypoint_zones = {w.get("zone_id") for w in run.get("waypoints", []) if w.get("zone_id")}
    total_zones = len(MISSION_ZONES)
    covered_zones = sum(1 for zone in MISSION_ZONES if zone in waypoint_zones)

    telemetry = run.get("telemetry", [])
    flight_time_sec = int(telemetry[-1]["t_sec"]) if telemetry else 0

    return {
        "coverage_percent": round((covered_zones / total_zones) * 100, 1) if total_zones else 0.0,
        "missed_zones": [zone for zone in MISSION_ZONES if zone not in waypoint_zones],
        "flight_time_sec": flight_time_sec,
        "anomaly_count": len(run.get("anomalies", [])),
    }


def load_latest_run(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> None:
    run_path = Path(__file__).parent.parent / "data" / "latest_run.json"
    run = load_latest_run(run_path)
    metrics = compute_metrics(run)
    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()
