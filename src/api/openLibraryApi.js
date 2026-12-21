import { OPEN_LIBRARY_BASE_URL, OPEN_LIBRARY_COVERS_URL } from "./config";

/**
 * Zoek boeken op titel, auteur of trefwoord.
 * Met sort kun je de volgorde bepalen, bijv. "readinglog" (meest gelezen).
 * Voorbeeld: searchBooks("fourth wing", { limit: 10 })
 */
export async function searchBooks(query, { limit = 20, sort } = {}) {
  const params = new URLSearchParams({ q: query, limit });
  if (sort) params.set("sort", sort);

  const url = `${OPEN_LIBRARY_BASE_URL}/search.json?${params}`;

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

/**
 * Zet een zoekresultaat van Open Library om naar de props
 * die de BookCard-component verwacht. Zo staat deze omzetting
 * maar op één plek in de code (DRY).
 */
export function toBookCardProps(book) {
  return {
    workId: book.key.replace("/works/", ""),
    title: book.title,
    author: book.author_name?.[0],
    coverUrl: getCoverUrl(book.cover_i),
    rating: book.ratings_average,
  };
}
