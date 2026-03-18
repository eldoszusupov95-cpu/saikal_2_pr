import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Detail from "./pages/Detail";

export default function App() {
  const [page, setPage] = useState("Home");
  const [selectedCocktail, setSelectedCocktail] = useState(null);

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <Navbar page={page} setPage={setPage} />
      {page === "Home"     && <Home setPage={setPage} />}
      {page === "About"    && <About />}
      {page === "Products" && <Products setPage={setPage} setSelectedCocktail={setSelectedCocktail} />}
      {page === "Detail"   && <Detail cocktail={selectedCocktail} setPage={setPage} />}
    </div>
  );
}
