import { Link } from "react-router-dom";
import { endpoints } from "../api/endpoints";
import { useFetch } from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

export default function Home() {
  const { data, loading, error } = useFetch(endpoints.categories());

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error.message} />;

  const categories = data?.categories ?? [];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h1 style={{ marginBottom: 6 }}>Categories</h1>
      <p style={{ marginTop: 0, color: "#555" }}>Pick a category to browse meals.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 14,
          marginTop: 14,
        }}
      >
        {categories.map((c) => (
          <Link
            key={c.idCategory}
            to={`/category/${encodeURIComponent(c.strCategory)}`}
            style={{
              border: "1px solid #eee",
              borderRadius: 12,
              padding: 12,
              textDecoration: "none",
              color: "inherit",
              display: "flex",
              gap: 12,
            }}
          >
            <img
              src={c.strCategoryThumb}
              alt={c.strCategory}
              style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10 }}
              loading="lazy"
            />
            <div>
              <div style={{ fontWeight: 700 }}>{c.strCategory}</div>
              <div style={{ fontSize: 13, color: "#555", marginTop: 6, lineHeight: 1.3 }}>
                {c.strCategoryDescription?.slice(0, 90)}…
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}