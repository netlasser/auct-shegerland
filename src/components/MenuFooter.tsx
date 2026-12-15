import React from 'react';
import { ArrowUp, MapPin, Phone } from 'lucide-react';
import type { RestaurantProfile } from '../types/menu';

interface MenuFooterProps {
  restaurant: RestaurantProfile;
  onScrollToTop: () => void;
}

export const MenuFooter: React.FC<MenuFooterProps> = ({
  restaurant,
  onScrollToTop,
}) => {
  const telHref = `tel:${restaurant.phone.replace(/\s+/g, '')}`;

  return (
    <footer className="bg-[#081B38] text-[#F5EFE2] border-t border-[#C4A05A]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-[#C4A05A]/20">
          <div className="md:col-span-7 space-y-4">
            <img
              src={restaurant.logoUrl}
              alt="Shegerland Foodcraft monogram"
              className="h-10 w-auto object-contain"
            />
            <div>
              <p className="font-display italic text-3xl sm:text-4xl text-[#C4A05A] leading-tight">
                {restaurant.closingHeadline}
              </p>
              <p className="font-display text-2xl sm:text-3xl text-[#F5EFE2] mt-1">
                {restaurant.closingNote}
              </p>
            </div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#F5EFE2]/65 pt-1">
              {restaurant.name} · {restaurant.descriptor}
            </p>
          </div>

          <div className="md:col-span-5 space-y-3 text-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-[#C4A05A] font-medium">
              Location & Contact
            </p>

            <div className="flex items-start gap-2.5 text-[#F5EFE2]/85">
              <MapPin
                className="w-4 h-4 text-[#C4A05A] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{restaurant.location}</p>
                <p className="text-[#F5EFE2]/65">{restaurant.cityCountry}</p>
              </div>
            </div>

            <a
              href={telHref}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-[#F5EFE2] hover:text-[#C4A05A] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C4A05A] shrink-0" aria-hidden="true" />
              <span>{restaurant.phone}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#F5EFE2]/65">
            All prices are listed in Ethiopian Birr ({restaurant.currencyCode}). Menu availability is updated at the restaurant.
          </p>

          <button
            type="button"
            onClick={onScrollToTop}
            className="min-h-[44px] px-4 border border-[#C4A05A]/45 rounded-sm text-xs uppercase tracking-[0.12em] text-[#C4A05A] hover:bg-[#C4A05A] hover:text-[#081B38] transition-colors inline-flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
