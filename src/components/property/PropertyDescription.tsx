'use client';

import { useState } from 'react';

interface PropertyDescriptionProps {
  description: string;
  maxLength?: number;
}

export function PropertyDescription({ description, maxLength = 300 }: PropertyDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = description.length > maxLength;

  return (
    <div className="mb-12">
      <h2 className="font-display text-3xl font-bold text-charcoal mb-4">
        About this place
      </h2>
      <div className="text-base text-charcoal leading-relaxed space-y-4">
        {shouldTruncate && !isExpanded ? (
          <>
            <p>{description.slice(0, maxLength)}...</p>
            <button
              onClick={() => setIsExpanded(true)}
              className="font-semibold underline text-charcoal hover:text-coral transition-colors duration-200"
            >
              Show more
            </button>
          </>
        ) : (
          <>
            <p>{description}</p>
            {shouldTruncate && (
              <button
                onClick={() => setIsExpanded(false)}
                className="font-semibold underline text-charcoal hover:text-coral transition-colors duration-200"
              >
                Show less
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
