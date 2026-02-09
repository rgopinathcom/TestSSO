/// <reference types="vite/client" />

const API_BASE = import.meta.env.VITE_API_BASE;

export const checkAuth = () =>
  fetch(`${API_BASE}/auth/me`, {
    credentials: "include",
  });

export const login = () => {
  window.location.href = `${API_BASE}/auth/login`;
};
