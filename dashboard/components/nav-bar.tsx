const FORM_URL = "#"; // Replace with Google Form URL when available

export function NavBar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 24px",
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span
        style={{
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.12em",
          color: "var(--text-primary)",
        }}
      >
        INSPECTPILOT
      </span>
      <a
        href={FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: "var(--accent)",
          color: "#fff",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.06em",
          padding: "8px 18px",
          borderRadius: "var(--radius-sm)",
          border: "none",
          display: "inline-block",
        }}
      >
        REQUEST ACCESS
      </a>
    </nav>
  );
}
