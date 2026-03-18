export default function Navbar({ page, setPage }) {
  const links = ["Home", "About", "Products"];
  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px 40px",
      background: "#fff",
      borderBottom: "1px solid #e5e7eb",
    }}>
      <div
        onClick={() => setPage("Home")}
        style={{ fontWeight: 800, fontSize: 18, color: "#00bcd4", cursor: "pointer", letterSpacing: 1 }}
      >
        COCKTAIL APP
      </div>
      <div style={{ display: "flex", gap: 28 }}>
        {links.map((link) => (
          <button key={link} onClick={() => setPage(link)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: 15, fontWeight: page === link ? 700 : 400,
            color: page === link ? "#00bcd4" : "#111",
            fontFamily: "'Segoe UI', sans-serif",
          }}>
            {link}
          </button>
        ))}
      </div>
    </nav>
  );
}
