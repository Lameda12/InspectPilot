# InspectPilot

InspectPilot is a portfolio-grade MVP for AI-assisted drone infrastructure inspection.

## MVP Scope

- Simulate one inspection mission around a structure
- Log mission telemetry to local JSON
- Compute four metrics:
  - `coverage_percent`
  - `missed_zones`
  - `flight_time_sec`
  - `anomaly_count`
- Show one dashboard page with the latest run

## Project Structure

```text
inspectpilot/
  README.md
  sim/
    main.py
    missions/
      roof_inspection.py
    scoring/
      metrics.py
    data/
      latest_run.json
  dashboard/
    app/
      page.tsx
    components/
      metric-card.tsx
      anomaly-table.tsx
    lib/
      types.ts
      load-run.ts
  docs/
    project-thesis.md
```

## Principles

- Keep architecture simple and readable
- Use local JSON storage
- No auth, no database, no overengineering
- Build in small, testable steps
