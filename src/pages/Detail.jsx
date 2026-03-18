export default function Detail({ cocktail, setPage }) {
  if (!cocktail) { setPage("Products"); return null; }

  // Ингредиенттерди чогулт
  const ingredients = [];
  for (let i = 1; i <= 15; i++) {
    const ing = cocktail[`strIngredient${i}`];
    const measure = cocktail[`strMeasure${i}`];
    if (ing) ingredients.push({ ing, measure: measure || "" });
  }

  return (
    <div style={{ background: "#f5f5f5", minHeight: "calc(100vh - 61px)", padding: "40px" }}>
      <button onClick={() => setPage("Products")} style={{
        background: "none", border: "none", cursor: "pointer",
        color: "#00bcd4", fontSize: 15, fontWeight: 600,
        display: "flex", alignItems: "center", gap: 6, marginBottom: 28,
        fontFamily: "'Segoe UI', sans-serif", padding: 0,
      }}>
        ← Back to Cocktails
      </button>

      <div style={{
        background: "#fff", borderRadius: 12, overflow: "hidden",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        display: "flex", gap: 0, flexWrap: "wrap",
      }}>
        <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink}
          style={{ width: 360, height: 360, objectFit: "cover", flexShrink: 0 }} />

        <div style={{ padding: "36px 40px", flex: 1, minWidth: 280 }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111", marginBottom: 8 }}>
            {cocktail.strDrink}
          </h2>
          <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
            <span style={{ background: "#e0f7fa", color: "#00838f", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>
              {cocktail.strCategory}
            </span>
            <span style={{ background: "#f3e8ff", color: "#6c5ce7", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>
              {cocktail.strAlcoholic}
            </span>
            {cocktail.strGlass && (
              <span style={{ background: "#fef3c7", color: "#92400e", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>
                🍸 {cocktail.strGlass}
              </span>
            )}
          </div>

          <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111", marginBottom: 10 }}>Ingredients</h3>
          <ul style={{ paddingLeft: 0, listStyle: "none", margin: "0 0 24px", display: "flex", flexWrap: "wrap", gap: 8 }}>
            {ingredients.map(({ ing, measure }, i) => (
              <li key={i} style={{
                background: "#f9fafb", border: "1px solid #e5e7eb",
                borderRadius: 8, padding: "6px 12px",
                fontSize: 13, color: "#374151", fontFamily: "'Segoe UI', sans-serif",
              }}>
                {measure && <span style={{ color: "#00bcd4", fontWeight: 600 }}>{measure.trim()} </span>}
                {ing}
              </li>
            ))}
          </ul>

          {cocktail.strInstructions && (
            <>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111", marginBottom: 10 }}>Instructions</h3>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.7, fontFamily: "'Segoe UI', sans-serif" }}>
                {cocktail.strInstructions}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
