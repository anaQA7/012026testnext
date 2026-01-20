import { MapPin } from 'lucide-react';

interface LocationSectionProps {
  location: string;
  neighborhood: string;
  mapImageUrl: string;
}

export function LocationSection({ location, neighborhood, mapImageUrl }: LocationSectionProps) {
  return (
    <div className="mb-12">
      <h2 className="font-display text-3xl font-bold text-charcoal mb-6">
        Where you'll be
      </h2>
      
      <div className="rounded-2xl overflow-hidden mb-6 h-[400px]">
        <img
          src={mapImageUrl}
          alt={`Map of ${location}`}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-charcoal" />
          <h3 className="font-semibold text-lg text-charcoal">{location}</h3>
        </div>
        <p className="text-charcoal leading-relaxed">{neighborhood}</p>
      </div>
    </div>
  );
}
