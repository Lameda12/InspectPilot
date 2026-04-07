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
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: 24,
        width: 300,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <ProfileIcon icon={meta.icon} />
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)" }}>{meta.label}</h2>
      <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>{meta.description}</p>
      <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>{lastRunText}</p>
      <form action={action}>
        <button
          type="submit"
          style={{
            width: "100%",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius-sm)",
            padding: "10px 0",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Run Inspection →
        </button>
      </form>
    </div>
  );
}
