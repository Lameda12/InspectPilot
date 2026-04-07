import type { Anomaly } from "../lib/types";

type AnomalyTableProps = {
  anomalies: Anomaly[];
};

const severityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };

const severityStyle: Record<string, { color: string }> = {
  high:   { color: "var(--red)" },
  medium: { color: "var(--yellow)" },
  low:    { color: "var(--text-muted)" },
};

export function AnomalyTable({ anomalies }: AnomalyTableProps) {
  if (!anomalies.length) {
    return (
      <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "32px 0" }}>
        No anomalies detected in this mission.
      </p>
    );
  }

  const sorted = [...anomalies].sort(
    (a, b) => (severityOrder[b.severity] ?? 0) - (severityOrder[a.severity] ?? 0)
  );

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {["Severity", "Zone", "Type", "ID"].map((h) => (
            <th
              key={h}
              style={{
                textAlign: "left",
                padding: "8px 12px",
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--text-muted)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((a) => {
          const st = severityStyle[a.severity] ?? severityStyle.low;
          return (
            <tr key={a.id}>
              <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", fontSize: 14 }}>
                <span style={{ color: st.color, marginRight: 6 }}>●</span>
                <span style={{ color: st.color, fontWeight: 600, textTransform: "capitalize" }}>
                  {a.severity}
                </span>
              </td>
              <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", fontSize: 14 }}>{a.zone_id}</td>
              <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", fontSize: 14 }}>{a.label}</td>
              <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", fontSize: 14, color: "var(--text-muted)" }}>{a.id}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
