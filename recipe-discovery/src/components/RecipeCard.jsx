import { Link } from "react-router-dom";
export default function RecipeCard({ meal }) {
  return (
    <Link
      to={`/recipe/${meal.idMeal}`}
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        border: "1px solid #eee",
        borderRadius: 12,
        overflow: "hidden",
        //className: "card",
      }}
    >
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        style={{ width: "100%", height: 180, objectFit: "cover" }}
        loading="lazy"
      />
      <div style={{ padding: 12, fontWeight: 600 }}>{meal.strMeal}</div>
    </Link>
  );
}