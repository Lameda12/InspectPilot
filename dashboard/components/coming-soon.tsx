"use client";

const FORM_URL = "#"; // Replace with Google Form URL when available

export function ComingSoonSection() {
  return (
    <section
      id="coming-soon"
      style={{
        background: "var(--bg)",
        padding: "96px 24px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: 640,
          width: "100%",
          border: "1px solid rgba(37,99,235,0.25)",
          borderRadius: "var(--radius)",
          padding: "56px 48px",
          textAlign: "center",
          background: "#000",
        }}
      >
        <p
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 16,
          }}
        >
          PRODUCTION PLATFORM
        </p>

        <h2
          style={{
            fontSize: "clamp(24px, 4vw, 36px)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "#fff",
            marginBottom: 20,
          }}
        >
          Full Fleet Operations.<br />Coming Summer 2026.
        </h2>

        <p
          style={{
            fontSize: 15,
            color: "var(--text-muted)",
            lineHeight: 1.7,
            marginBottom: 8,
          }}
        >
          Autonomous infrastructure intelligence — proven at scale across China&apos;s
          infrastructure network. Now being built for North American operators.
        </p>

        <p
          style={{
            fontSize: 13,
            color: "var(--text-muted)",
            opacity: 0.7,
            marginBottom: 36,
          }}
        >
          Real-time fleet telemetry · Multi-site scheduling · Compliance exports
        </p>

        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            type="email"
            placeholder="your@email.com"
            readOnly
            onClick={() => {
              if (typeof window !== "undefined") window.open(FORM_URL, "_blank");
            }}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              padding: "12px 18px",
              fontSize: 13,
              color: "var(--text-muted)",
              width: 220,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          />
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
              padding: "12px 20px",
              borderRadius: "var(--radius-sm)",
              display: "inline-block",
              whiteSpace: "nowrap",
            }}
          >
            REQUEST ACCESS
          </a>
        </div>
      </div>
    </section>
  );
}
