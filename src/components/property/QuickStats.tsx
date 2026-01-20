import { Users, Home, Bed, Bath } from 'lucide-react';

interface QuickStatsProps {
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
}

export function QuickStats({ guests, bedrooms, beds, bathrooms }: QuickStatsProps) {
  const stats = [
    { icon: Users, label: `${guests} guests` },
    { icon: Home, label: `${bedrooms} bedrooms` },
    { icon: Bed, label: `${beds} beds` },
    { icon: Bath, label: `${bathrooms} bathrooms` },
  ];

  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="flex items-center gap-2 px-4 py-2 bg-beige rounded-full"
        >
          <stat.icon className="w-4 h-4 text-charcoal" />
          <span className="text-sm font-medium text-charcoal">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
