import { useParams } from "react-router-dom";
import { endpoints } from "../api/endpoints";
import { useFetch } from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

export default function Category() {
  const { categoryName } = useParams();
  const decoded = decodeURIComponent(categoryName);

  const { data, loading, error } = useFetch(endpoints.byCategory(decoded));

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error.message} />;

  const meals = data?.meals ?? [];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h1 style={{ marginBottom: 6 }}>{decoded}</h1>
      <p style={{ marginTop: 0, color: "#555" }}>{meals.length} meals </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 14,
          marginTop: 14,
        }}
      >
        {meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}