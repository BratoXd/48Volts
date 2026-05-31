import logo from "../assets/48_volts_studio_logo.png";

export default function Header() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 0 24px",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <img src={logo} alt="48 Volts Studio" style={{ height: 40, width: "auto" }} />

      <nav style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <a href="/" style={{ fontSize: 14, color: "#6B6B68", textDecoration: "none" }}>
          Inicio
        </a>
        <a href="/sesiones" style={{ fontSize: 14, color: "#6B6B68", textDecoration: "none" }}>
          Sesiones
        </a>
        <a href="/agendar" style={{ fontSize: 14, color: "#111111", fontWeight: 500, textDecoration: "none" }}>
          Agenda
        </a>

        <span style={{ display: "flex", gap: 12, marginLeft: 4, color: "#6B6B68" }}>
          <a href="#" aria-label="Instagram" style={{ color: "inherit", display: "flex" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="#" aria-label="TikTok" style={{ color: "inherit", display: "flex" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 3c.3 2 1.6 3.4 3.5 3.6v2.5c-1.3 0-2.5-.4-3.5-1v5.6a4.9 4.9 0 1 1-4.9-4.9c.3 0 .6 0 .9.1v2.6a2.4 2.4 0 1 0 1.6 2.2V3h2.4z" />
            </svg>
          </a>
          <a href="#" aria-label="YouTube" style={{ color: "inherit", display: "flex" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="6" width="18" height="12" rx="3" />
              <path d="M10.5 9.3l4.5 2.7-4.5 2.7z" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </span>
      </nav>
    </header>
  );
}
