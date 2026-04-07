# InspectPilot Thesis

## Problem

Infrastructure inspections are repetitive, safety-critical, and produce large volumes of visual and telemetry data. Teams need quick mission-level insight without heavy tooling overhead.

## Hypothesis

A lightweight copilot that combines simulated mission execution with concise, explainable metrics can accelerate inspection review and demonstrate clear value before production integration.

## MVP Research Questions

1. Can one simulated mission produce useful telemetry and anomaly summaries?
2. Are four core metrics enough for a first-pass inspection health view?
3. Does a single-page dashboard improve operator comprehension of mission outcomes?

## MVP Boundaries

- One mission profile around a structure
- Local JSON as the only data store
- No authentication or multi-user workflows
- No external database or cloud infrastructure

## System Outline

- `sim/` generates mission runs and writes `latest_run.json`
- `sim/scoring/metrics.py` computes:
  - `coverage_percent`
  - `missed_zones`
  - `flight_time_sec`
  - `anomaly_count`
- `dashboard/` renders the most recent run and its anomalies

## Success Criteria

- A mission can be simulated end-to-end locally
- Run output is persisted in readable JSON
- Metrics are deterministic and easy to verify
- Dashboard displays latest run without backend services

## Future Extensions (Post-MVP)

- Multiple mission histories
- Trend charts and mission comparisons
- Severity-weighted anomaly scoring
- Route optimization suggestions
- Real drone or digital-twin data adapters
