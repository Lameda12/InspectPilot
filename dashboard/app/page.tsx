import { loadLatestRun } from "../lib/load-run";
import { MissionCard } from "../components/mission-card";
import type { MissionProfile } from "../lib/types";

const PROFILES: MissionProfile[] = ["roof", "bridge", "solar_farm"];

export default async function Page() {
  const runs = await Promise.all(PROFILES.map((p) => loadLatestRun(p)));

  return (
    <main>
      <header
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: "48px 24px 32px",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)" }}>
            InspectPilot
          </span>
          <span style={{ fontSize: 14, color: "var(--text-muted)" }}>
            AI-assisted drone inspection
          </span>
        </div>
      </header>

      <section
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: "0 24px 48px",
          display: "flex",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        {PROFILES.map((profile, i) => (
          <MissionCard
            key={profile}
            profile={profile}
            lastRun={runs[i]?.started_at ?? null}
          />
        ))}
      </section>
    </main>
  );
}
