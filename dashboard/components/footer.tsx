export function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        padding: "24px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <span
        style={{
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.12em",
          color: "var(--text-primary)",
        }}
      >
        INSPECTPILOT
      </span>
      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
        © 2026 InspectPilot. AI-assisted drone inspection.
      </span>
    </footer>
  );
}
