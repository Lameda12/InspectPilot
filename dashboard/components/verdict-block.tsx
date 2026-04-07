import type { MissionRunWithMetrics, MissionProfile } from "../lib/types";
import { buildVerdict } from "../lib/verdict";

type VerdictBlockProps = {
  run: MissionRunWithMetrics;
  profile: MissionProfile;
};

export function VerdictBlock({ run, profile }: VerdictBlockProps) {
  const verdict = buildVerdict(run, profile);
  return (
    <div
      style={{
        borderLeft: "3px solid var(--accent)",
        padding: "16px 20px",
        background: "var(--accent-muted)",
        borderRadius: "0 var(--radius) var(--radius) 0",
        marginBottom: 24,
      }}
    >
      <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 6 }}>AI Verdict</p>
      <p style={{ fontSize: 15, lineHeight: 1.6 }}>{verdict}</p>
    </div>
  );
}
