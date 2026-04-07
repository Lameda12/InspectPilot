import Link from "next/link";
import { loadLatestRun } from "../../lib/load-run";
import { MetricCard } from "../../components/metric-card";
import { AnomalyTable } from "../../components/anomaly-table";
import { PriorityActions } from "../../components/priority-actions";
import { VerdictBlock } from "../../components/verdict-block";
import { StatusPill } from "../../components/status-pill";
import { PROFILE_META } from "../../lib/types";
import type { MissionProfile } from "../../lib/types";

function getMissionStatus(
  run: { metrics: { anomaly_count: number; coverage_percent: number }; anomalies: { severity: string }[] }
): "Healthy" | "Risk" | "Critical" {
  const { anomaly_count, coverage_percent } = run.metrics;
  const hasHighSeverity = run.anomalies.some((a) => a.severity === "high");
  if (hasHighSeverity || anomaly_count >= 3 || coverage_percent < 70) return "Critical";
  if (anomaly_count >= 1 || coverage_percent < 90) return "Risk";
  return "Healthy";
}

type PageProps = {
  searchParams: Promise<{ profile?: string }>;
};

export default async function ResultsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const rawProfile = params.profile;
  const validProfiles: MissionProfile[] = ["roof", "bridge", "solar_farm"];
  const profile: MissionProfile = validProfiles.includes(rawProfile as MissionProfile)
    ? (rawProfile as MissionProfile)
    : "roof";

  const run = await loadLatestRun(profile);

  if (!run) {
    return (
      <main style={{ maxWidth: 980, margin: "0 auto", padding: 24 }}>
        <Link href="/" style={{ fontSize: 14, color: "var(--text-muted)" }}>← All Missions</Link>
        <p style={{ marginTop: 32, color: "var(--text-muted)" }}>
          No mission data found for this profile. Run an inspection first.
        </p>
      </main>
    );
  }

  const meta = PROFILE_META[profile];
  const status = getMissionStatus(run);
  const { coverage_percent, missed_zones, flight_time_sec, anomaly_count } = run.metrics;

  const highCount = run.anomalies.filter((a) => a.severity === "high").length;
  const medCount = run.anomalies.filter((a) => a.severity === "medium").length;
  const lowCount = run.anomalies.filter((a) => a.severity === "low").length;

  return (
    <main style={{ maxWidth: 980, margin: "0 auto", padding: 24 }}>
      <Link
        href="/"
        style={{ fontSize: 14, color: "var(--text-muted)", display: "inline-block", marginBottom: 24 }}
      >
        ← All Missions
      </Link>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>{run.mission_id}</h1>
          <span
            style={{
              background: "var(--accent)",
              color: "#fff",
              borderRadius: "var(--radius-sm)",
              padding: "3px 8px",
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {meta.label}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 14, color: "var(--text-muted)" }}>
            {new Date(run.started_at).toLocaleString()}
          </span>
          <StatusPill status={status} />
        </div>
      </div>

      <VerdictBlock run={run} profile={profile} />

      <section style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
        <MetricCard
          label="Coverage"
          value={coverage_percent}
          unit="%"
          subline={coverage_percent >= 90 ? "above 90% threshold ✓" : "below 90% threshold ✗"}
          ok={coverage_percent >= 90}
        />
        <MetricCard
          label="Flight Time"
          value={flight_time_sec}
          unit="s"
          subline="flight duration"
        />
        <MetricCard
          label="Anomalies"
          value={anomaly_count}
          subline={`${highCount} high · ${medCount} medium · ${lowCount} low`}
          ok={anomaly_count === 0}
        />
        <MetricCard
          label="Missed Zones"
          value={missed_zones.length}
          subline={missed_zones.length === 0 ? "full coverage" : missed_zones.join(", ")}
          ok={missed_zones.length === 0}
        />
      </section>

      <PriorityActions run={run} />
      <AnomalyTable anomalies={run.anomalies} />
    </main>
  );
}
