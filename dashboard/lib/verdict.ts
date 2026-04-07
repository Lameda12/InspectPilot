import type { MissionRunWithMetrics, MissionProfile } from "./types";
import { PROFILE_META } from "./types";

export function buildVerdict(run: MissionRunWithMetrics, profile: MissionProfile): string {
  const label = PROFILE_META[profile].label;
  const { coverage_percent, missed_zones } = run.metrics;
  const anomaly_count = run.anomalies.length;

  // Sentence 1
  const s1 = `${label} inspection completed at ${coverage_percent}% coverage.`;

  // Sentence 2
  let s2: string;
  if (anomaly_count === 0) {
    s2 = "No anomalies detected.";
  } else if (anomaly_count === 1) {
    const a = run.anomalies[0];
    s2 = `One ${a.severity}-severity ${a.label} detected at ${a.zone_id}.`;
  } else {
    const severityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };
    const highest = run.anomalies.reduce((prev, curr) =>
      (severityOrder[curr.severity] ?? 0) > (severityOrder[prev.severity] ?? 0) ? curr : prev
    );
    s2 = `${anomaly_count} anomalies detected, including ${highest.severity}-severity findings.`;
  }

  // Sentence 3
  const hasHigh = run.anomalies.some((a) => a.severity === "high");
  let s3: string;
  if (missed_zones.length > 0) {
    s3 = `Missed zones: ${missed_zones.join(", ")}. Re-flight recommended.`;
  } else if (coverage_percent < 90) {
    s3 = "Coverage below 90% threshold — re-flight recommended.";
  } else if (hasHigh) {
    s3 = "Immediate engineering review required.";
  } else {
    s3 = "No re-flight required.";
  }

  return `${s1} ${s2} ${s3}`;
}
