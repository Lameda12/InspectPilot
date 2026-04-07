import argparse
import json
from pathlib import Path

from missions import bridge_inspection, roof_inspection, solar_farm_inspection

MISSION_BUILDERS = {
    "roof": roof_inspection.build_run,
    "bridge": bridge_inspection.build_run,
    "solar_farm": solar_farm_inspection.build_run,
}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="InspectPilot mission simulator")
    parser.add_argument(
        "--profile",
        choices=["roof", "bridge", "solar_farm"],
        default="roof",
        help="Mission profile to simulate",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    run = MISSION_BUILDERS[args.profile]()
    out_path = Path(__file__).parent / "data" / f"latest_{args.profile}_run.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(run, indent=2), encoding="utf-8")
    print(f"Wrote {args.profile} mission run: {out_path}")


if __name__ == "__main__":
    main()
