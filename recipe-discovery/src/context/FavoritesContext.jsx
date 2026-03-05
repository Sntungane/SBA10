import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage("favoriteMealIds", []);

  const addFavorite = (id) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const removeFavorite = (id) => {
    setFavoriteIds((prev) => prev.filter((x) => x !== id));
  };

  const isFavorite = (id) => favoriteIds.includes(id);

  const value = useMemo(
    () => ({ favoriteIds, addFavorite, removeFavorite, isFavorite }),
    [favoriteIds]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}