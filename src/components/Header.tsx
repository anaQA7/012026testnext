import { Search, Menu, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-light-gray">
      <div className="max-w-[1920px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="font-display text-2xl font-bold text-coral">
              StayScape
            </h1>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-4 px-6 py-3 border border-light-gray rounded-full shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer">
            <span className="text-sm font-semibold text-charcoal">Anywhere</span>
            <div className="w-px h-6 bg-light-gray" />
            <span className="text-sm font-semibold text-charcoal">Any week</span>
            <div className="w-px h-6 bg-light-gray" />
            <span className="text-sm text-warm-gray">Add guests</span>
            <div className="bg-coral p-2 rounded-full">
              <Search className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:flex text-charcoal hover:bg-beige">
              Become a host
            </Button>
            <button className="p-2 hover:bg-beige rounded-full transition-colors duration-200">
              <Menu className="w-5 h-5 text-charcoal" />
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border border-light-gray rounded-full hover:shadow-md transition-shadow duration-200">
              <Menu className="w-4 h-4 text-charcoal" />
              <div className="bg-charcoal rounded-full p-1">
                <User className="w-4 h-4 text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
