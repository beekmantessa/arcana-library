import { OPEN_LIBRARY_BASE_URL, OPEN_LIBRARY_COVERS_URL } from "./config";

// NB: Open Library vraagt (optioneel maar aanbevolen) om een User-Agent header.
// In de browser kun je die header meestal niet zelf zetten (dat doet de browser
// zelf al), dus dit is vooral relevant als je ooit vanaf een Node-backend fetcht.
// Zie: https://openlibrary.org/developers/api

/**
 * Zoek boeken op titel, auteur of trefwoord.
 * Voorbeeld: searchBooks("fourth wing")
 */
export async function searchBooks(query, { limit = 20 } = {}) {
  const url = `${OPEN_LIBRARY_BASE_URL}/search.json?q=${encodeURIComponent(
    query
  )}&limit=${limit}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Open Library search mislukt: ${response.status}`);
  }
  const data = await response.json();
  return data.docs; // array van boekresultaten
}

/**
 * Haal details van één boek/work op via het Open Library work-ID
 * (bijv. "OL15626917W").
 */
export async function getWorkDetails(workId) {
  const url = `${OPEN_LIBRARY_BASE_URL}/works/${workId}.json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Boekdetails ophalen mislukt: ${response.status}`);
  }
  return response.json();
}

/**
 * Haal auteursinformatie op via het Open Library auteurs-ID (bijv. "OL33421A").
 */
export async function getAuthorDetails(authorId) {
  const url = `${OPEN_LIBRARY_BASE_URL}/authors/${authorId}.json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Auteursinfo ophalen mislukt: ${response.status}`);
  }
  return response.json();
}

/**
 * Bouw een cover-image URL. size is "S", "M" of "L".
 * Voorbeeld: getCoverUrl(8225261, "M")
 */
export function getCoverUrl(coverId, size = "M") {
  if (!coverId) return null;
  return `${OPEN_LIBRARY_COVERS_URL}/b/id/${coverId}-${size}.jpg`;
}
