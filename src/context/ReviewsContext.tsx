import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
}

interface ReviewsContextType {
  getProductReviews: (productId: string) => Review[];
  addReview: (productId: string, rating: number, title: string, comment: string) => void;
  getAverageRating: (productId: string) => number;
  getReviewCount: (productId: string) => number;
  markHelpful: (reviewId: string) => void;
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined);

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    const storedReviews = localStorage.getItem('reviews');
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    }
  }, []);

  const saveReviews = (updatedReviews: Review[]) => {
    setReviews(updatedReviews);
    localStorage.setItem('reviews', JSON.stringify(updatedReviews));
  };

  const getProductReviews = (productId: string) => {
    return reviews.filter(r => r.productId === productId).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  };

  const addReview = (productId: string, rating: number, title: string, comment: string) => {
    if (!user) return;

    const newReview: Review = {
      id: Date.now().toString(),
      productId,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      rating,
      title,
      comment,
      date: new Date().toISOString(),
      helpful: 0
    };

    saveReviews([...reviews, newReview]);
  };

  const getAverageRating = (productId: string) => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) return 0;
    
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / productReviews.length;
  };

  const getReviewCount = (productId: string) => {
    return getProductReviews(productId).length;
  };

  const markHelpful = (reviewId: string) => {
    const updated = reviews.map(review =>
      review.id === reviewId
        ? { ...review, helpful: review.helpful + 1 }
        : review
    );
    saveReviews(updated);
  };

  return (
    <ReviewsContext.Provider
      value={{
        getProductReviews,
        addReview,
        getAverageRating,
        getReviewCount,
        markHelpful,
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
