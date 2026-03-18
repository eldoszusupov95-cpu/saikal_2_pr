export default function Home({ setPage }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "calc(100vh - 61px)",
      background: "#f5f5f5",
      padding: 20,
    }}>
      <div style={{
        background: "#fff",
        borderRadius: 8,
        padding: "80px 60px",
        textAlign: "center",
        maxWidth: 900,
        width: "100%",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      }}>
        <h1 style={{
          fontSize: 52,
          fontFamily: "'주남체', 'Dancing Script', cursive",
          fontWeight: 400,
          color: "#111",
          margin: "0 0 48px",
          lineHeight: 1.3,
        }}>
          It's time for some Cocktails
        </h1>
        <button
          onClick={() => setPage("Products")}
          style={{
            padding: "16px 40px",
            background: "#00bcd4",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 17,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "'Segoe UI', sans-serif",
            letterSpacing: 0.5,
          }}
        >
          View Cocktails
        </button>
      </div>
    </div>
  );
}
