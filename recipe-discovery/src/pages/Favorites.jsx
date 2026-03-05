import { useFavorites } from "../context/FavoritesContext";
import { endpoints } from "../api/endpoints";
import { useFetch } from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import RecipeCard from "../components/RecipeCard";

function FavoriteMealCard({ id }) {
  const { data, loading, error } = useFetch(endpoints.recipeById(id));

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error.message} />;

  const meal = data?.meals?.[0];
  if (!meal) return null;

  return <RecipeCard meal={meal} />;
}

export default function Favorites() {
  const { favoriteIds } = useFavorites();

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h1 style={{ marginBottom: 6 }}>Favorites</h1>

      {favoriteIds.length === 0 ? (
        <p style={{ color: "#555" }}>
          You don’t have any favorites yet. Browse categories and add some!
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 14,
            marginTop: 14,
          }}
        >
          {favoriteIds.map((id) => (
            <FavoriteMealCard key={id} id={id} />
          ))}
        </div>
      )}
    </div>
  );
}