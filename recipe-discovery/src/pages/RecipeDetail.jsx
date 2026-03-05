import { useParams } from "react-router-dom";
import { endpoints } from "../api/endpoints";
import { useFetch } from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/FavoritesContext";

function extractIngredients(meal) {
  // TheMealDB: strIngredient1..20 + strMeasure1..20
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`]?.trim();
    const meas = meal[`strMeasure${i}`]?.trim();
    if (ing) list.push(`${meas ? `${meas} ` : ""}${ing}`.trim());
  }
  return list;
}

export default function RecipeDetail() {
  const { recipeId } = useParams();
  const { data, loading, error } = useFetch(endpoints.recipeById(recipeId));
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error.message} />;

  const meal = data?.meals?.[0];
  if (!meal) return <ErrorMessage message="Recipe not found." />;

  const fav = isFavorite(meal.idMeal);
  const ingredients = extractIngredients(meal);

  const toggleFavorite = () => {
    if (fav) removeFavorite(meal.idMeal);
    else addFavorite(meal.idMeal);
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h1 style={{ marginBottom: 10 }}>{meal.strMeal}</h1>

      <button
        onClick={toggleFavorite}
        style={{
          padding: "10px 12px",
          borderRadius: 10,
          border: "1px solid #ddd",
          marginBottom: 14,
          cursor: "pointer",
        }}
      >
        {fav ? "Remove from Favorites" : "Add to Favorites"}
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 18 }}>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          style={{ width: "100%", borderRadius: 14, border: "1px solid #eee" }}
        />

        <div style={{ border: "1px solid #eee", borderRadius: 14, padding: 14 }}>
          <h2 style={{ marginTop: 0 }}>Ingredients</h2>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {ingredients.map((x, idx) => (
              <li key={idx} style={{ marginBottom: 6 }}>
                {x}
              </li>
            ))}
          </ul>

          {meal.strArea && (
            <p style={{ marginTop: 12, color: "#555" }}>
              <strong>Area:</strong> {meal.strArea}
            </p>
          )}
          {meal.strCategory && (
            <p style={{ marginTop: 6, color: "#555" }}>
              <strong>Category:</strong> {meal.strCategory}
            </p>
          )}
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <h2>Instructions</h2>
        <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{meal.strInstructions}</p>
      </div>
    </div>
  );
}