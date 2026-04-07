import type { MissionRunWithMetrics } from "../lib/types";

type ActionItem = {
  priority: "P1" | "P2" | "P3";
  text: string;
};

function getPriorityActions(run: MissionRunWithMetrics): ActionItem[] {
  const actions: ActionItem[] = [];
  const hasHighSeverity = run.anomalies.some((a) => a.severity === "high");
  const hasMediumSeverity = run.anomalies.some((a) => a.severity === "medium");

  if (run.metrics.anomaly_count === 0 && run.metrics.coverage_percent >= 95) {
    return [{ priority: "P1", text: "No urgent action. Continue routine monitoring schedule." }];
  }

  if (hasHighSeverity) {
    actions.push({
      priority: "P1",
      text: "Immediate inspection required for high-severity anomaly before next routine cycle.",
    });
  } else if (hasMediumSeverity) {
    actions.push({
      priority: "P1",
      text: "Review medium-severity anomaly with maintenance lead within 24 hours.",
    });
  } else if (run.metrics.anomaly_count > 0) {
    actions.push({
      priority: "P1",
      text: "Triage detected anomalies and assign owner for corrective follow-up.",
    });
  }

  if (run.metrics.coverage_percent < 90) {
    actions.push({
      priority: "P2",
      text: `Re-flight recommended: mission coverage is ${run.metrics.coverage_percent}%, below 90%.`,
    });
  }

  if (run.metrics.missed_zones.length > 0) {
    actions.push({
      priority: "P2",
      text: `Schedule targeted capture for missed zones: ${run.metrics.missed_zones.join(", ")}.`,
    });
  }

  if (actions.length < 3) {
    actions.push({
      priority: "P3",
      text: "Attach this mission summary to the maintenance ticket for audit traceability.",
    });
  }

  return actions.slice(0, 3);
}

const priorityStyle: Record<string, { color: string; bg: string; border: string }> = {
  P1: { color: "var(--red)",        bg: "var(--red-muted)",    border: "var(--red)" },
  P2: { color: "var(--yellow)",     bg: "var(--yellow-muted)", border: "var(--yellow)" },
  P3: { color: "var(--text-muted)", bg: "transparent",         border: "var(--border)" },
};

export function PriorityActions({ run }: { run: MissionRunWithMetrics }) {
  const actions = getPriorityActions(run);

  return (
    <section style={{ marginBottom: 24 }}>
      <h2
        style={{
          fontSize: 14,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--text-muted)",
          marginBottom: 12,
        }}
      >
        Priority Actions
      </h2>
      {actions.map((action, idx) => {
        const ps = priorityStyle[action.priority] ?? priorityStyle.P3;
        return (
          <div
            key={`${action.priority}-${idx}`}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 0",
              borderBottom: "1px solid var(--border)",
              alignItems: "flex-start",
            }}
          >
            <span
              style={{
                color: ps.color,
                background: ps.bg,
                border: `1px solid ${ps.border}`,
                borderRadius: "var(--radius-sm)",
                padding: "2px 8px",
                fontSize: 11,
                fontWeight: 700,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {action.priority}
            </span>
            <span style={{ fontSize: 14, color: "var(--text-primary)" }}>{action.text}</span>
          </div>
        );
      })}
    </section>
  );
}
