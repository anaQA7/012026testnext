'use client';

import { useState } from 'react';
import { Wifi, UtensilsCrossed, Car, Tv, Wind, Waves, Dumbbell, TreePine, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Amenity {
  icon: React.ElementType;
  name: string;
  category: string;
}

const amenities: Amenity[] = [
  { icon: Wifi, name: 'WiFi', category: 'Basic' },
  { icon: UtensilsCrossed, name: 'Kitchen', category: 'Basic' },
  { icon: Car, name: 'Free parking', category: 'Basic' },
  { icon: Tv, name: '55" HDTV', category: 'Entertainment' },
  { icon: Wind, name: 'Air conditioning', category: 'Climate' },
  { icon: Waves, name: 'Pool', category: 'Outdoor' },
  { icon: Dumbbell, name: 'Gym', category: 'Facilities' },
  { icon: TreePine, name: 'Garden view', category: 'Outdoor' },
];

export function AmenitiesSection() {
  const [showModal, setShowModal] = useState(false);
  const visibleAmenities = amenities.slice(0, 6);

  const categorizedAmenities = amenities.reduce((acc, amenity) => {
    if (!acc[amenity.category]) {
      acc[amenity.category] = [];
    }
    acc[amenity.category].push(amenity);
    return acc;
  }, {} as Record<string, Amenity[]>);

  return (
    <div className="mb-12">
      <h2 className="font-display text-3xl font-bold text-charcoal mb-6">
        What this place offers
      </h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        {visibleAmenities.map((amenity, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 opacity-0 animate-in fade-in duration-300"
            style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'forwards' }}
          >
            <amenity.icon className="w-6 h-6 text-charcoal" />
            <span className="text-base text-charcoal">{amenity.name}</span>
          </div>
        ))}
      </div>

      <Button
        variant="outline"
        onClick={() => setShowModal(true)}
        className="border-charcoal text-charcoal hover:bg-beige"
      >
        Show all {amenities.length} amenities
      </Button>

      {/* Amenities Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-cream rounded-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto relative">
            <div className="sticky top-0 bg-cream border-b border-light-gray p-6 flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-charcoal">
                All amenities
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-beige rounded-full transition-colors duration-200"
              >
                <X className="w-6 h-6 text-charcoal" />
              </button>
            </div>
            
            <div className="p-6 space-y-8">
              {Object.entries(categorizedAmenities).map(([category, items]) => (
                <div key={category}>
                  <h4 className="font-semibold text-lg text-charcoal mb-4">
                    {category}
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {items.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <amenity.icon className="w-6 h-6 text-charcoal" />
                        <span className="text-base text-charcoal">{amenity.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
