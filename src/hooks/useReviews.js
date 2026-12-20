import { useState, useEffect, useCallback } from "react";
import { getReviewsForBook, createReview } from "../api/noviApi";
import { useAuthContext } from "../context/AuthContext";

// openLibraryWorkId is het Open Library work-ID van het boek (bijv. "OL15626917W"),
// niet een NOVI-eigen boek-ID (want boeken staan niet in de NOVI database).
export function useReviews(openLibraryWorkId) {
  const { token, user } = useAuthContext();
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadReviews = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getReviewsForBook(openLibraryWorkId);
      setReviews(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [openLibraryWorkId]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  async function submitReview({ title, content, rating }) {
    await createReview({
      openLibraryWorkId,
      title,
      content,
      rating,
      userId: user?.id,
      token,
    });
    await loadReviews(); // ververs de lijst na het plaatsen
  }

  return { reviews, isLoading, error, submitReview };
}
