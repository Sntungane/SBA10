const BASE = "https://www.themealdb.com/api/json/v1/1";

export const endpoints = {
  categories: () => `${BASE}/categories.php`,
  byCategory: (categoryName) => `${BASE}/filter.php?c=${encodeURIComponent(categoryName)}`,
  recipeById: (id) => `${BASE}/lookup.php?i=${encodeURIComponent(id)}`,
  searchByName: (query) => `${BASE}/search.php?s=${encodeURIComponent(query)}`,
};