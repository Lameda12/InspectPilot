import { loadLatestRun } from "../lib/load-run";
import { MissionCard } from "../components/mission-card";
import { NavBar } from "../components/nav-bar";
import { HeroSection } from "../components/hero-section";
import { StatsBar } from "../components/stats-bar";
import { ComingSoonSection } from "../components/coming-soon";
import { Footer } from "../components/footer";
import type { MissionProfile } from "../lib/types";

const PROFILES: MissionProfile[] = ["roof", "bridge", "solar_farm"];

export default async function Page() {
  const runs = await Promise.all(PROFILES.map((p) => loadLatestRun(p)));

  return (
    <>
      <NavBar />
      <HeroSection />
      <StatsBar />

      <section id="systems" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <p
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 32,
            }}
          >
            SYSTEMS // TRY THE DEMO
          </p>
          <div
            style={{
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
          </div>
        </div>
      </section>

      <ComingSoonSection />
      <Footer />
    </>
  );
}
