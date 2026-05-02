import { apiFetch } from "../api/apiClient";

export const onAuthStateChanged = async (callback) => {
  try {
    const user = await apiFetch("/auth/me");
    callback(user);
  } catch {
    callback(null);
  }
};

export const signOut = () => {
  localStorage.removeItem("access_token");
};
