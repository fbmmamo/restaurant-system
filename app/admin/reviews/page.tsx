'use client';

import { useState, useEffect } from 'react';
import { Review, reviewService } from '@/lib/services/reviewService';
import './reviews-mgmt.css';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterRating, setFilterRating] = useState<string>('all');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const data = await reviewService.getAll();
      setReviews(data.reverse()); // Most recent first
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (window.confirm('Delete this review?')) {
      try {
        await reviewService.delete(id);
        fetchReviews();
      } catch (error) {
        console.error('Error deleting review:', error);
      }
    }
  };

  const filteredReviews =
    filterRating === 'all'
      ? reviews
      : reviews.filter((review) => review.rating.toString() === filterRating);

  if (loading) return <div className="loading">Loading reviews...</div>;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

  return (
    <div className="reviews-mgmt-container">
      <div className="reviews-header">
        <h1>⭐ Reviews Management</h1>
        <div className="avg-rating">
          <span className="rating-value">{avgRating}</span>
          <span className="rating-stars">
            {'⭐'.repeat(Math.round(parseFloat(avgRating.toString())))}
          </span>
          <span className="total-reviews">({reviews.length} reviews)</span>
        </div>
      </div>

      <div className="filter-buttons">
        <button
          className={`filter-btn ${filterRating === 'all' ? 'active' : ''}`}
          onClick={() => setFilterRating('all')}
        >
          All
        </button>
        {[5, 4, 3, 2, 1].map((rating) => (
          <button
            key={rating}
            className={`filter-btn ${filterRating === rating.toString() ? 'active' : ''}`}
            onClick={() => setFilterRating(rating.toString())}
          >
            {'⭐'.repeat(rating)} {rating}
          </button>
        ))}
      </div>

      <div className="reviews-list">
        {filteredReviews.length === 0 ? (
          <p className="no-reviews">No reviews found</p>
        ) : (
          filteredReviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <h4>{review.userName}</h4>
                  <span className="rating-badge">
                    {'⭐'.repeat(review.rating)}
                  </span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => review.id && handleDeleteReview(review.id)}
                >
                  🗑️ Delete
                </button>
              </div>

              <p className="review-comment">{review.comment}</p>

              {review.menuItemId && (
                <p className="menu-item">
                  <strong>About:</strong> Menu Item ID: {review.menuItemId}
                </p>
              )}

              <div className="review-footer">
                <small>Order #{review.orderId.slice(0, 8)}</small>
                <small>
                  {review.createdAt?.toDate?.().toLocaleDateString()}
                </small>
                <small>👍 {review.helpful || 0} found helpful</small>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
