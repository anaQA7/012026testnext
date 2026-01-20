'use client';

import { Heart, Star } from 'lucide-react';
import { useState } from 'react';

interface PropertyHeaderProps {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
}

export function PropertyHeader({ title, location, rating, reviewCount }: PropertyHeaderProps) {
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveToggle = () => {
    setIsSaved(!isSaved);
  };

  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-2">
          {title}
        </h1>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-charcoal text-charcoal" />
            <span className="font-semibold text-charcoal">{rating.toFixed(2)}</span>
            <span className="text-warm-gray">({reviewCount} reviews)</span>
          </div>
          <span className="text-warm-gray">•</span>
          <span className="text-warm-gray underline">{location}</span>
        </div>
      </div>
      <button
        onClick={handleSaveToggle}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-beige transition-all duration-300"
        aria-label="Save property"
      >
        <Heart
          className={`w-6 h-6 transition-all duration-300 ${
            isSaved
              ? 'fill-coral text-coral scale-110'
              : 'text-charcoal hover:scale-110'
          }`}
        />
        <span className="text-sm font-medium text-charcoal">Save</span>
      </button>
    </div>
  );
}
