import { useState, useEffect } from "react";
import { searchBooks } from "../api/openLibraryApi";

// Voorbeeld custom hook die een zoekopdracht naar Open Library afhandelt,
// inclusief loading- en error-state (nodig voor criterium 3.4: errors en
// laadtijd communiceren in de UI).
export function useBooks(query) {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setBooks([]);
      return;
    }

    let isCancelled = false;

    async function fetchBooks() {
      setIsLoading(true);
      setError(null);
      try {
        const results = await searchBooks(query);
        if (!isCancelled) setBooks(results);
      } catch (err) {
        if (!isCancelled) setError(err.message);
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    fetchBooks();

    // Voorkomt state-updates als de component al is unmount't
    // (bijv. gebruiker navigeert weg tijdens het laden).
    return () => {
      isCancelled = true;
    };
  }, [query]);

  return { books, isLoading, error };
}
