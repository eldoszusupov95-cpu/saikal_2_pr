export default function About() {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      minHeight: "calc(100vh - 61px)", background: "#f5f5f5", padding: 20,
    }}>
      <div style={{
        background: "#fff", borderRadius: 8, padding: "60px",
        maxWidth: 700, width: "100%", boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      }}>
        <h2 style={{ fontSize: 32, fontWeight: 700, color: "#00bcd4", marginBottom: 20 }}>
          About Cocktail App
        </h2>
        <p style={{ fontSize: 16, color: "#555", lineHeight: 1.8, fontFamily: "'Segoe UI', sans-serif" }}>
          Welcome to <strong>Cocktail App</strong> — your ultimate guide to discovering amazing cocktail recipes from around the world.
        </p>
        <p style={{ fontSize: 16, color: "#555", lineHeight: 1.8, marginTop: 16, fontFamily: "'Segoe UI', sans-serif" }}>
          Powered by <strong>TheCocktailDB API</strong>, we bring you hundreds of cocktails with detailed ingredients and instructions.
          Whether you're a home bartender or a professional mixologist, find your perfect drink here!
        </p>
      </div>
    </div>
  );
}
