export function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* Video background — place public/hero.mp4 to activate */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.jpg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.5,
        }}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
        }}
      />

      {/* Subtle grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.03) 39px,rgba(255,255,255,0.03) 40px)," +
            "repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(255,255,255,0.03) 39px,rgba(255,255,255,0.03) 40px)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: 800,
          padding: "0 24px",
        }}
      >
        <p
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 20,
          }}
        >
          AUTONOMOUS INSPECTION PLATFORM
        </p>

        <h1
          style={{
            fontSize: "clamp(40px, 8vw, 72px)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 1.0,
            color: "#fff",
            marginBottom: 20,
          }}
        >
          See Every Fault.<br />Before It Fails.
        </h1>

        <p
          style={{
            fontSize: 18,
            color: "var(--text-muted)",
            marginBottom: 36,
            maxWidth: 500,
            margin: "0 auto 36px",
          }}
        >
          AI-assisted drone inspection for roofs, bridges, and solar farms.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="#systems"
            style={{
              background: "var(--accent)",
              color: "#fff",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
              padding: "14px 28px",
              borderRadius: "var(--radius-sm)",
              display: "inline-block",
            }}
          >
            TRY THE DEMO →
          </a>
          <a
            href="#coming-soon"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
              fontSize: 13,
              fontWeight: 600,
              padding: "14px 28px",
              borderRadius: "var(--radius-sm)",
              display: "inline-block",
            }}
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
