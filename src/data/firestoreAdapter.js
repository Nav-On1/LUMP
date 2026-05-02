import { apiFetch } from "../api/apiClient";

export const getNotes = () => apiFetch("/notes");
export const addNote = (data) =>
  apiFetch("/notes", {
    method: "POST",
    body: JSON.stringify(data)
  });

export const deleteNote = (id) =>
  apiFetch(`/notes/${id}`, { method: "DELETE" });
