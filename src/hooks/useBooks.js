import { useState, useEffect } from "react";
import { searchBooks } from "../api/openLibraryApi";

// Custom hook die boeken ophaalt bij Open Library, inclusief loading- en error-state
export function useBooks(query, { limit = 20, sort } = {}) {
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
        const results = await searchBooks(query, { limit, sort });
        if (!isCancelled) setBooks(results);
      } catch (err) {
        if (!isCancelled) setError(err.message);
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    fetchBooks();

    // Voorkomt state-updates als de component al weg is
    return () => {
      isCancelled = true;
    };
  }, [query, limit, sort]);

  return { books, isLoading, error };
}