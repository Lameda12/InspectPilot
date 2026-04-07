type MetricCardProps = {
  label: string;
  value: string | number;
  unit?: string;
  subline: string;
  ok?: boolean;
};

export function MetricCard({ label, value, unit, subline, ok }: MetricCardProps) {
  const sublineColor =
    ok === true ? "var(--green)" : ok === false ? "var(--red)" : "var(--text-muted)";

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "16px 20px",
        minWidth: 200,
        flexGrow: 1,
      }}
    >
      <p
        style={{
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--text-muted)",
          marginBottom: 8,
        }}
      >
        {label}
      </p>
      <p style={{ fontSize: 32, fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
        {value}
        {unit && (
          <span style={{ fontSize: 16, fontWeight: 400, color: "var(--text-muted)", marginLeft: 4 }}>
            {unit}
          </span>
        )}
      </p>
      <p style={{ fontSize: 12, color: sublineColor, marginTop: 4 }}>{subline}</p>
    </div>
  );
}
