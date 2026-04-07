"use server";

import { redirect } from "next/navigation";
import type { MissionProfile } from "../lib/types";
import { PROFILE_META } from "../lib/types";

type MissionCardProps = {
  profile: MissionProfile;
  lastRun: string | null;
};

function ProfileIcon({ icon }: { icon: "building" | "bridge" | "solar" }) {
  if (icon === "building") {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="20" width="24" height="14" />
        <polyline points="4,20 20,6 36,20" />
      </svg>
    );
  }
  if (icon === "bridge") {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" y1="28" x2="36" y2="28" />
        <line x1="10" y1="12" x2="10" y2="28" />
        <line x1="30" y1="12" x2="30" y2="28" />
        <path d="M4,28 Q10,14 20,12 Q30,14 36,28" />
      </svg>
    );
  }
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" />
      <rect x="22" y="6" width="12" height="12" />
      <rect x="6" y="22" width="12" height="12" />
      <rect x="22" y="22" width="12" height="12" />
    </svg>
  );
}

async function runMission(profile: MissionProfile) {
  "use server";
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  await fetch(`${base}/api/run-mission?profile=${profile}`, { method: "POST" });
  redirect(`/results?profile=${profile}`);
}

export async function MissionCard({ profile, lastRun }: MissionCardProps) {
  const meta = PROFILE_META[profile];
  const lastRunText = lastRun
    ? `Last run: ${new Date(lastRun).toLocaleString()}`
    : "Never inspected";

  const action = runMission.bind(null, profile);

  return (
    <div
      style={{
        width: 300,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: 160,
          background: "#111",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ProfileIcon icon={meta.icon} />
        <span
          style={{
            position: "absolute",
            bottom: 10,
            left: 12,
            fontSize: 9,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          {meta.label}
        </span>
      </div>

      <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>{meta.label}</h2>
        <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>{meta.description}</p>
        <p style={{ fontSize: 11, color: "var(--text-muted)", opacity: 0.6, margin: 0 }}>{lastRunText}</p>
        <form action={action}>
        <button
          type="submit"
          style={{
            width: "100%",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius-sm)",
            padding: "12px 0",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.06em",
          }}
        >
          RUN INSPECTION →
        </button>
        </form>
      </div>
    </div>
  );
}
