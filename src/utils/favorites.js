import { FAVORITES_KEY } from "./storage";

export function getFavorites() {
  const favorites = localStorage.getItem(FAVORITES_KEY);
  return favorites ? JSON.parse(favorites) : [];
}

export function isFavorite(id) {
  return getFavorites().some((stay) => stay.Id === id);
}

export function addFavorite(stay) {
  const favorites = getFavorites();

  if (!favorites.some((item) => item.Id === stay.Id)) {
    favorites.push(stay);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }
}

export function removeFavorite(id) {
  const favorites = getFavorites().filter((stay) => stay.Id !== id);

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function clearFavorites() {
  localStorage.removeItem(FAVORITES_KEY);
}
