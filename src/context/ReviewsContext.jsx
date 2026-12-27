import { createContext, useContext, useEffect, useState } from 'react';
import { STORAGE_KEYS, getStorageItem, setStorageItem } from '../utils/storage.js';

const ReviewsContext = createContext(null);

export function ReviewsProvider({ children }) {
  const [reviewsByProduct, setReviewsByProduct] = useState(() => {
    const stored = getStorageItem(STORAGE_KEYS.REVIEWS, {});
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  });

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.REVIEWS, reviewsByProduct);
  }, [reviewsByProduct]);

  function getProductReviews(productId) {
    const list = reviewsByProduct[String(productId)];
    return Array.isArray(list) ? list : [];
  }

  function addReview(productId, { rating, author, comment }) {
    const key = String(productId);
    const newReview = {
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productId: key,
      rating: Number(rating),
      author: author.trim(),
      comment: comment.trim(),
      date: new Date().toISOString(),
    };

    setReviewsByProduct((prev) => {
      const existing = Array.isArray(prev[key]) ? prev[key] : [];
      return {
        ...prev,
        [key]: [newReview, ...existing],
      };
    });

    return newReview;
  }

  return (
    <ReviewsContext.Provider
      value={{
        reviewsByProduct,
        getProductReviews,
        addReview,
      }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewsProvider');
  }
  return context;
}
