import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PropertyHeader } from '@/components/property/PropertyHeader';
import { ImageGallery } from '@/components/property/ImageGallery';
import { QuickStats } from '@/components/property/QuickStats';
import { HostCard } from '@/components/property/HostCard';
import { PropertyDescription } from '@/components/property/PropertyDescription';
import { AmenitiesSection } from '@/components/property/AmenitiesSection';
import { BookingCard } from '@/components/property/BookingCard';
import { ReviewsSection } from '@/components/property/ReviewsSection';
import { LocationSection } from '@/components/property/LocationSection';
import { CancellationPolicy } from '@/components/property/CancellationPolicy';

// Mock data for the property
const propertyData = {
  title: 'Stunning Beachfront Villa with Infinity Pool',
  location: 'Malibu, California',
  rating: 4.95,
  reviewCount: 128,
  pricePerNight: 450,
  images: [
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
  ],
  guests: 8,
  bedrooms: 4,
  beds: 5,
  bathrooms: 3,
  host: {
    name: 'Sarah',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    joinedDate: 'August 2018',
    verified: true,
  },
  description:
    'Escape to this breathtaking beachfront villa perched on the stunning Malibu coastline. Wake up to panoramic ocean views and fall asleep to the sound of crashing waves. This luxurious 4-bedroom retreat features floor-to-ceiling windows, designer interiors, and a spectacular infinity pool that appears to merge with the Pacific Ocean. The open-concept living space seamlessly blends indoor and outdoor living, with multiple terraces perfect for entertaining or quiet contemplation. The gourmet kitchen is a chef\'s dream, equipped with top-of-the-line appliances and a massive island overlooking the ocean. Each bedroom is a private sanctuary with en-suite bathrooms and direct beach access. Whether you\'re seeking adventure with world-class surfing at your doorstep, or relaxation in your private spa, this villa offers the ultimate California coastal experience.',
  ratingBreakdown: {
    cleanliness: 4.9,
    accuracy: 4.95,
    checkin: 5.0,
    communication: 4.98,
    location: 5.0,
    value: 4.8,
  },
  reviews: [
    {
      id: '1',
      author: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      date: 'March 2024',
      rating: 5,
      comment:
        'Absolutely stunning property! The photos don\'t do it justice. Waking up to those ocean views every morning was magical. Sarah was an incredible host - responsive and thoughtful. We celebrated our anniversary here and it couldn\'t have been more perfect.',
    },
    {
      id: '2',
      author: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      date: 'February 2024',
      rating: 5,
      comment:
        'This villa exceeded all expectations. The infinity pool is a dream, and having direct beach access made our stay unforgettable. Perfect for our family reunion. Everyone had their own space but we could all gather in the amazing living area.',
    },
    {
      id: '3',
      author: 'James Wilson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      date: 'January 2024',
      rating: 5,
      comment:
        'Incredible location and the house is even better in person. We spent most of our time on the deck watching the sunset. The kitchen was perfect for our group dinners. Will definitely be back!',
    },
    {
      id: '4',
      author: 'Sophia Martinez',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
      date: 'December 2023',
      rating: 5,
      comment:
        'A true luxury experience from start to finish. The attention to detail in every room is remarkable. We loved the outdoor shower and the fire pit for evening gatherings. Sarah thought of everything!',
    },
    {
      id: '5',
      author: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
      date: 'November 2023',
      rating: 5,
      comment:
        'Perfect getaway spot. The sound of waves, the incredible views, and the modern amenities made this a 10/10 stay. Great for remote work too - the wifi was excellent and there were plenty of beautiful spots to set up my laptop.',
    },
    {
      id: '6',
      author: 'Lisa Thompson',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80',
      date: 'October 2023',
      rating: 5,
      comment:
        'We had the most amazing week here. The kids loved the pool and beach access, while my husband and I enjoyed the peaceful mornings with coffee on the terrace. This place has it all!',
    },
  ],
  neighborhood:
    'Located in the heart of Malibu\'s exclusive Carbon Beach, you\'re steps away from some of California\'s most beautiful coastline. The neighborhood offers world-class dining at Nobu Malibu and Geoffrey\'s, boutique shopping at the Malibu Country Mart, and the stunning natural beauty of Point Dume State Beach. Hiking trails in the Santa Monica Mountains are just a short drive away.',
  mapImageUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80',
  cancellationPolicy: {
    type: 'Flexible',
    description:
      'Free cancellation for 48 hours after booking. Cancel up to 5 days before check-in for a partial refund.',
    timeline: [
      'Full refund if cancelled within 48 hours of booking (and at least 14 days before check-in)',
      '50% refund if cancelled at least 5 days before check-in',
      'No refund if cancelled less than 5 days before check-in',
      'Cleaning fees are always refunded if the guest cancels before check-in',
    ],
  },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      
      {/* Main Content */}
      <div className="max-w-[1120px] mx-auto px-6 py-8">
        <PropertyHeader
          title={propertyData.title}
          location={propertyData.location}
          rating={propertyData.rating}
          reviewCount={propertyData.reviewCount}
        />

        <ImageGallery images={propertyData.images} />

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-[1fr_400px] gap-16">
          {/* Left Column - Main Content */}
          <div>
            <QuickStats
              guests={propertyData.guests}
              bedrooms={propertyData.bedrooms}
              beds={propertyData.beds}
              bathrooms={propertyData.bathrooms}
            />

            <div className="mb-8">
              <HostCard
                name={propertyData.host.name}
                avatar={propertyData.host.avatar}
                joinedDate={propertyData.host.joinedDate}
                verified={propertyData.host.verified}
              />
            </div>

            <div className="border-t border-light-gray pt-8 mb-8">
              <PropertyDescription description={propertyData.description} />
            </div>

            <div className="border-t border-light-gray pt-8 mb-8">
              <AmenitiesSection />
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="hidden lg:block">
            <BookingCard
              pricePerNight={propertyData.pricePerNight}
              rating={propertyData.rating}
              reviewCount={propertyData.reviewCount}
              maxGuests={propertyData.guests}
            />
          </div>
        </div>

        {/* Full Width Sections */}
        <div className="border-t border-light-gray pt-12">
          <ReviewsSection
            overallRating={propertyData.rating}
            totalReviews={propertyData.reviewCount}
            reviews={propertyData.reviews}
            ratingBreakdown={propertyData.ratingBreakdown}
          />
        </div>

        <div className="border-t border-light-gray pt-12">
          <LocationSection
            location={propertyData.location}
            neighborhood={propertyData.neighborhood}
            mapImageUrl={propertyData.mapImageUrl}
          />
        </div>

        <CancellationPolicy
          policyType={propertyData.cancellationPolicy.type}
          description={propertyData.cancellationPolicy.description}
          refundTimeline={propertyData.cancellationPolicy.timeline}
        />
      </div>

      {/* Mobile Sticky Booking Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-light-gray p-4 shadow-lg z-40">
        <div className="flex items-center justify-between max-w-[1120px] mx-auto">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-xl font-semibold text-charcoal">
                ${propertyData.pricePerNight}
              </span>
              <span className="text-warm-gray text-sm">night</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <span className="font-semibold text-charcoal">★ {propertyData.rating}</span>
              <span className="text-warm-gray">({propertyData.reviewCount})</span>
            </div>
          </div>
          <button className="bg-coral hover:bg-coral/90 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300">
            Reserve
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
