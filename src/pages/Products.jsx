import { useState, useEffect } from "react";

const API = "https://www.thecocktaildb.com/api/json/v1/1";

export default function Products({ setPage, setSelectedCocktail }) {
  const [cocktails, setCocktails] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCocktails = (query) => {
    setLoading(true);
    fetch(`${API}/search.php?s=${query}`)
      .then((r) => r.json())
      .then((data) => {
        setCocktails(data.drinks || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchCocktails("a");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCocktails(search);
  };

  const handleCard = (cocktail) => {
    setSelectedCocktail(cocktail);
    setPage("Detail");
  };

  return (
    <div style={{ background: "#f5f5f5", minHeight: "calc(100vh - 61px)", padding: "40px 40px" }}>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: "flex", gap: 10, marginBottom: 36, maxWidth: 500 }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search cocktails..."
          style={{
            flex: 1, padding: "10px 16px", fontSize: 15,
            border: "2px solid #e5e7eb", borderRadius: 8, outline: "none",
            fontFamily: "'Segoe UI', sans-serif",
          }}
        />
        <button type="submit" style={{
          padding: "10px 22px", background: "#00bcd4", color: "#fff",
          border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600,
          cursor: "pointer", fontFamily: "'Segoe UI', sans-serif",
        }}>
          Search
        </button>
      </form>

      {loading && (
        <div style={{ textAlign: "center", color: "#999", padding: 40 }}>Жүктөлүп жатат...</div>
      )}

      {!loading && cocktails.length === 0 && (
        <div style={{ textAlign: "center", color: "#999", padding: 40 }}>Коктейл табылган жок.</div>
      )}

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 24,
      }}>
        {cocktails.map((c) => (
          <div
            key={c.idDrink}
            onClick={() => handleCard(c)}
            style={{
              background: "#fff", borderRadius: 12, overflow: "hidden",
              cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,188,212,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
            }}
          >
            <img src={c.strDrinkThumb} alt={c.strDrink}
              style={{ width: "100%", height: 200, objectFit: "cover" }} />
            <div style={{ padding: "14px 16px" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "#111", marginBottom: 4 }}>
                {c.strDrink}
              </div>
              <div style={{ fontSize: 12, color: "#00bcd4", fontWeight: 500 }}>
                {c.strCategory}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
