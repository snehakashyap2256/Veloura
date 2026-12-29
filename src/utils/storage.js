// src/utils/storage.js

export const USERS_KEY = "users";
export const CURRENT_USER_KEY = "currentUser";
export const FAVORITES_KEY = "veloura_favorites";

// ---------- Users ----------

export const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// ---------- Current User ----------

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
};

export const saveCurrentUser = (user) => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};

export const removeCurrentUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// ---------- Favorites ----------

export const getFavorites = () => {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || {};
};

export const saveFavorites = (favorites) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
};
