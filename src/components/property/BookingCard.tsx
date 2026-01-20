'use client';

import { useState } from 'react';
import { Calendar, Users, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';

interface BookingCardProps {
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  maxGuests: number;
}

interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

export function BookingCard({ pricePerNight, rating, reviewCount, maxGuests }: BookingCardProps) {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState<GuestCounts>({
    adults: 1,
    children: 0,
    infants: 0,
    pets: 0,
  });
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [error, setError] = useState('');

  const totalGuests = guests.adults + guests.children;
  const nights = checkIn && checkOut ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)) : 0;
  const subtotal = pricePerNight * nights;
  const cleaningFee = 75;
  const serviceFee = subtotal * 0.14;
  const total = subtotal + cleaningFee + serviceFee;

  const updateGuestCount = (type: keyof GuestCounts, increment: boolean) => {
    const newGuests = { ...guests };
    if (increment) {
      if (type === 'adults' || type === 'children') {
        if (totalGuests >= maxGuests) {
          setError(`Maximum ${maxGuests} guests allowed`);
          return;
        }
      }
      newGuests[type]++;
    } else {
      if (type === 'adults' && guests.adults <= 1) return;
      if (newGuests[type] > 0) {
        newGuests[type]--;
      }
    }
    setError('');
    setGuests(newGuests);
  };

  return (
    <Card className="sticky top-24 p-6 shadow-lg border-light-gray">
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <span className="font-mono text-3xl font-semibold text-charcoal">
            ${pricePerNight}
          </span>
          <span className="text-warm-gray ml-1">night</span>
        </div>
        <div className="flex items-center gap-1 text-sm">
          <span className="font-semibold text-charcoal">★ {rating}</span>
          <span className="text-warm-gray">({reviewCount})</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {/* Date Pickers */}
        <div className="grid grid-cols-2 border border-light-gray rounded-lg overflow-hidden">
          <Popover>
            <PopoverTrigger asChild>
              <button className="flex flex-col p-3 text-left border-r border-light-gray hover:bg-beige transition-colors duration-200">
                <span className="text-xs font-semibold text-charcoal mb-1">CHECK-IN</span>
                <span className="text-sm text-warm-gray">
                  {checkIn ? checkIn.toLocaleDateString() : 'Add date'}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <button className="flex flex-col p-3 text-left hover:bg-beige transition-colors duration-200">
                <span className="text-xs font-semibold text-charcoal mb-1">CHECKOUT</span>
                <span className="text-sm text-warm-gray">
                  {checkOut ? checkOut.toLocaleDateString() : 'Add date'}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={(date) => !checkIn || date <= checkIn}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guest Picker */}
        <Popover open={showGuestPicker} onOpenChange={setShowGuestPicker}>
          <PopoverTrigger asChild>
            <button className="w-full flex items-center justify-between p-3 border border-light-gray rounded-lg hover:bg-beige transition-colors duration-200">
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-charcoal mb-1">GUESTS</span>
                <span className="text-sm text-warm-gray">
                  {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}
                </span>
              </div>
              <Users className="w-5 h-5 text-charcoal" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <div className="p-4 space-y-4">
              {[
                { key: 'adults' as keyof GuestCounts, label: 'Adults', subtitle: 'Age 13+' },
                { key: 'children' as keyof GuestCounts, label: 'Children', subtitle: 'Age 2-12' },
                { key: 'infants' as keyof GuestCounts, label: 'Infants', subtitle: 'Under 2' },
                { key: 'pets' as keyof GuestCounts, label: 'Pets', subtitle: '' },
              ].map(({ key, label, subtitle }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-charcoal">{label}</div>
                    {subtitle && <div className="text-sm text-warm-gray">{subtitle}</div>}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateGuestCount(key, false)}
                      disabled={key === 'adults' ? guests[key] <= 1 : guests[key] <= 0}
                      className="w-8 h-8 rounded-full border border-light-gray hover:border-charcoal disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                      <Minus className="w-4 h-4 mx-auto text-charcoal" />
                    </button>
                    <span className="font-mono w-8 text-center text-charcoal">{guests[key]}</span>
                    <button
                      onClick={() => updateGuestCount(key, true)}
                      className="w-8 h-8 rounded-full border border-light-gray hover:border-charcoal transition-colors duration-200"
                    >
                      <Plus className="w-4 h-4 mx-auto text-charcoal" />
                    </button>
                  </div>
                </div>
              ))}
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <Button
        className="w-full bg-coral hover:bg-coral/90 text-white font-semibold py-6 rounded-lg transition-all duration-300"
        disabled={!checkIn || !checkOut}
      >
        Reserve
      </Button>

      {nights > 0 && (
        <div className="mt-6 space-y-3">
          <p className="text-center text-sm text-warm-gray mb-4">
            You won't be charged yet
          </p>
          <div className="space-y-2 pb-4 border-b border-light-gray">
            <div className="flex justify-between text-charcoal">
              <span className="underline">${pricePerNight} × {nights} nights</span>
              <span className="font-mono">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-charcoal">
              <span className="underline">Cleaning fee</span>
              <span className="font-mono">${cleaningFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-charcoal">
              <span className="underline">Service fee</span>
              <span className="font-mono">${serviceFee.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex justify-between font-semibold text-charcoal text-lg">
            <span>Total</span>
            <span className="font-mono">${total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </Card>
  );
}
