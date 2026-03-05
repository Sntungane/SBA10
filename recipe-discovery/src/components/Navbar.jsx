import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate(`/search?query=${encodeURIComponent(query)}`);
    setQ("");
  };

  const navStyle = ({ isActive }) => ({
    padding: "8px 10px",
    borderRadius: 8,
    textDecoration: "none",
    color: "inherit",
    background: isActive ? "#f2f2f2" : "transparent",
  });

  return (
    <header style={{ borderBottom: "1px solid #eee" }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: 14,
          display: "flex",
          gap: 12,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link to="/" style={{ fontWeight: 800, textDecoration: "none", color: "inherit" }}>
          Recipe Discovery
        </Link>

        <nav style={{ display: "flex", gap: 8 }}>
          <NavLink to="/" style={navStyle} end>
            Home
          </NavLink>
          <NavLink to="/favorites" style={navStyle}>
            Favorites
          </NavLink>
        </nav>

        <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search meals…"
            style={{ padding: 8, borderRadius: 8, border: "1px solid #ddd", width: 220 }}
          />
          <button style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd" }}>
            Search
          </button>
        </form>
      </div>
    </header>
  );
}