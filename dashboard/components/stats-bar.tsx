const STATS = [
  { value: "3", label: "MISSION TYPES" },
  { value: "94%", label: "AVG COVERAGE" },
  { value: "<2s", label: "ANALYSIS TIME" },
  { value: "AI", label: "POWERED" },
];

export function StatsBar() {
  return (
    <div
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      {STATS.map((stat, i) => (
        <div
          key={stat.label}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
          }}
        >
          <div
            style={{
              padding: "28px 48px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: "0.2em",
                color: "var(--text-muted)",
                marginTop: 6,
              }}
            >
              {stat.label}
            </div>
          </div>
          {i < STATS.length - 1 && (
            <div
              style={{
                width: 1,
                height: 40,
                background: "var(--border)",
                flexShrink: 0,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
