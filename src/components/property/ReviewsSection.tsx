'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Review {
  id: string;
  author: string;
  avatar: string;
  date: string;
  rating: number;
  comment: string;
}

interface ReviewsSectionProps {
  overallRating: number;
  totalReviews: number;
  reviews: Review[];
  ratingBreakdown: {
    cleanliness: number;
    accuracy: number;
    checkin: number;
    communication: number;
    location: number;
    value: number;
  };
}

export function ReviewsSection({ overallRating, totalReviews, reviews, ratingBreakdown }: ReviewsSectionProps) {
  const [sortBy, setSortBy] = useState('recent');
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 6;

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'highest') return b.rating - a.rating;
    if (sortBy === 'lowest') return a.rating - b.rating;
    return 0;
  });

  const totalPages = Math.ceil(sortedReviews.length / reviewsPerPage);
  const displayedReviews = sortedReviews.slice(
    (currentPage - 1) * reviewsPerPage,
    currentPage * reviewsPerPage
  );

  const categories = [
    { label: 'Cleanliness', value: ratingBreakdown.cleanliness },
    { label: 'Accuracy', value: ratingBreakdown.accuracy },
    { label: 'Check-in', value: ratingBreakdown.checkin },
    { label: 'Communication', value: ratingBreakdown.communication },
    { label: 'Location', value: ratingBreakdown.location },
    { label: 'Value', value: ratingBreakdown.value },
  ];

  return (
    <div className="mb-12">
      <div className="flex items-center gap-2 mb-8">
        <Star className="w-8 h-8 fill-charcoal text-charcoal" />
        <h2 className="font-display text-3xl font-bold text-charcoal">
          {overallRating.toFixed(2)} · {totalReviews} reviews
        </h2>
      </div>

      {/* Rating Breakdown */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {categories.map((category) => (
          <div key={category.label}>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-charcoal">{category.label}</span>
              <span className="font-mono text-charcoal">{category.value.toFixed(1)}</span>
            </div>
            <div className="h-1 bg-light-gray rounded-full overflow-hidden">
              <div
                className="h-full bg-charcoal rounded-full transition-all duration-500"
                style={{ width: `${(category.value / 5) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Sort Dropdown */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-lg text-charcoal">Guest reviews</h3>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="highest">Highest Rated</SelectItem>
            <SelectItem value="lowest">Lowest Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {displayedReviews.map((review) => (
          <div key={review.id} className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src={review.avatar} alt={review.author} />
                <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-charcoal">{review.author}</p>
                <p className="text-sm text-warm-gray">{review.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating
                      ? 'fill-charcoal text-charcoal'
                      : 'text-light-gray'
                  }`}
                />
              ))}
            </div>
            <p className="text-charcoal leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-full hover:bg-beige disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <ChevronLeft className="w-5 h-5 text-charcoal" />
          </button>
          <span className="text-sm text-charcoal">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-full hover:bg-beige disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <ChevronRight className="w-5 h-5 text-charcoal" />
          </button>
        </div>
      )}
    </div>
  );
}
