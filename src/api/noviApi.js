import { NOVI_API_BASE_URL, NOVI_PROJECT_ID } from "./config";

// Let op: de NOVI Dynamic API biedt GEEN self-service registratie-endpoint.
// Gebruikers worden vooraf gedefinieerd in het JSON-configuratiebestand
// (zie novi-api-config.json in de root van dit project, "users"-array).
// Zie verantwoordingsdocument voor de onderbouwing van deze keuze: het
// oorspronkelijke functioneel ontwerp ging uit van vrije registratie, maar
// de API ondersteunt alleen inloggen met vooraf aangemaakte accounts.

async function noviFetch(path, { method = "GET", body, token } = {}) {
  const headers = {
    "Content-Type": "application/json",
    "novi-education-project-id": NOVI_PROJECT_ID,
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${NOVI_API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || `NOVI API fout: ${response.status}`);
  }

  // Sommige endpoints (zoals DELETE) geven geen body terug.
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

/**
 * Inloggen met een vooraf aangemaakt account (zie novi-api-config.json).
 * Retourneert { token, user: { email, roles } }.
 */
export function loginUser({ email, password }) {
  return noviFetch("/api/login", {
    method: "POST",
    body: { email, password },
  });
}

// Uitloggen vereist geen API-call: de token wordt alleen lokaal verwijderd
// (zie AuthContext.logout).

// --- Reviews ---

export function getReviewsForBook(openLibraryWorkId) {
  return noviFetch(`/api/reviews?openLibraryWorkId=${openLibraryWorkId}`);
}

export function createReview({ openLibraryWorkId, title, content, rating, userId, token }) {
  return noviFetch("/api/reviews", {
    method: "POST",
    body: { openLibraryWorkId, title, content, rating, userId },
    token,
  });
}

export function updateReview({ id, title, content, rating, token }) {
  return noviFetch(`/api/reviews/${id}`, {
    method: "PATCH",
    body: { title, content, rating },
    token,
  });
}

export function deleteReview({ id, token }) {
  return noviFetch(`/api/reviews/${id}`, { method: "DELETE", token });
}

// --- Lijsten ---

export function getUserLists({ userId, token }) {
  return noviFetch(`/api/lists?userId=${userId}`, { token });
}

export function createList({ name, userId, token }) {
  return noviFetch("/api/lists", {
    method: "POST",
    body: { name, userId },
    token,
  });
}

export function deleteList({ id, token }) {
  return noviFetch(`/api/lists/${id}`, { method: "DELETE", token });
}

// --- Boek-in-lijst (listItems) ---

export function addBookToList({ listId, openLibraryWorkId, status, token }) {
  return noviFetch("/api/listItems", {
    method: "POST",
    body: { listId, openLibraryWorkId, status },
    token,
  });
}

export function getListItems({ listId, token }) {
  return noviFetch(`/api/listItems?listId=${listId}`, { token });
}

export function removeListItem({ id, token }) {
  return noviFetch(`/api/listItems/${id}`, { method: "DELETE", token });
}
