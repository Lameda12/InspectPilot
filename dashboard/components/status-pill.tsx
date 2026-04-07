type StatusPillProps = { status: "Healthy" | "Risk" | "Critical" };

export function StatusPill({ status }: StatusPillProps) {
  const styles: Record<string, { color: string; bg: string; border: string }> = {
    Healthy:  { color: "var(--green)",  bg: "var(--green-muted)",  border: "var(--green)" },
    Risk:     { color: "var(--yellow)", bg: "var(--yellow-muted)", border: "var(--yellow)" },
    Critical: { color: "var(--red)",    bg: "var(--red-muted)",    border: "var(--red)" },
  };
  const s = styles[status];
  return (
    <span
      style={{
        color: s.color,
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: 999,
        padding: "4px 10px",
        fontSize: 12,
        fontWeight: 700,
        display: "inline-block",
      }}
    >
      {status}
    </span>
  );
}
