'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CancellationPolicyProps {
  policyType: string;
  description: string;
  refundTimeline: string[];
}

export function CancellationPolicy({ policyType, description, refundTimeline }: CancellationPolicyProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border-t border-light-gray pt-12">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between mb-4 group"
      >
        <h2 className="font-display text-3xl font-bold text-charcoal">
          Cancellation policy
        </h2>
        {isExpanded ? (
          <ChevronUp className="w-6 h-6 text-charcoal group-hover:scale-110 transition-transform duration-200" />
        ) : (
          <ChevronDown className="w-6 h-6 text-charcoal group-hover:scale-110 transition-transform duration-200" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="inline-block px-4 py-2 bg-beige rounded-full">
            <span className="font-semibold text-charcoal">{policyType}</span>
          </div>
          
          <p className="text-charcoal leading-relaxed">{description}</p>

          <div className="space-y-2">
            <h4 className="font-semibold text-charcoal">Refund timeline:</h4>
            <ul className="space-y-2">
              {refundTimeline.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-coral mt-1">•</span>
                  <span className="text-charcoal">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
