import React, { useState } from 'react';
import type {
  FeaturedHighlight,
  MenuCategory,
  MenuCategoryId,
  RestaurantProfile,
} from '../types/menu';

interface HeroOverviewProps {
  restaurant: RestaurantProfile;
  categories: MenuCategory[];
  featuredHighlights: FeaturedHighlight[];
  onSelectCategory: (categoryId: MenuCategoryId) => void;
}

const FeaturedPhotoPlate: React.FC<{
  item: FeaturedHighlight;
  onSelect: () => void;
}> = ({ item, onSelect }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#C4A05A]/30 bg-[#0D1B2E] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
    >
      {!imgFailed ? (
        <img
          src={item.imageUrl}
          alt={item.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover ${item.imagePosition ?? 'object-center'} transition-opacity duration-200 group-hover:opacity-95`}
        />
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-[#122645] text-[#C4A05A] font-display text-lg px-3 text-center">
          {item.title}
        </div>
      )}

      {/* Measured contrast scrim strictly along the lower caption band so dish photography stays bright */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#081B38]/92 via-[#081B38]/48 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <p className="text-[11px] uppercase tracking-[0.12em] text-[#C4A05A] font-medium">
          <span className="font-display font-semibold">{item.romanNumeral}</span> · {item.categoryTitle}
        </p>
        <p className="font-display text-lg sm:text-xl font-semibold text-[#F5EFE2] leading-snug mt-0.5 group-hover:text-[#C4A05A] transition-colors">
          {item.title}
        </p>
      </div>
    </button>
  );
};

export const HeroOverview: React.FC<HeroOverviewProps> = ({
  restaurant,
  categories,
  featuredHighlights,
  onSelectCategory,
}) => {
  return (
    <section
      aria-label="Shegerland Foodcraft overview"
      className="bg-[#081B38] text-[#F5EFE2] border-b border-[#C4A05A]/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-8 sm:pt-10 sm:pb-14">
        {/* Focal Brand Lockup: Single proud SFC monogram + subtle location line */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-[#C4A05A]/20">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <img
              src={restaurant.logoUrl}
              alt="Shegerland Foodcraft official monogram"
              className="h-11 sm:h-14 w-auto object-contain shrink-0"
            />
            <div className="space-y-0.5 min-w-0">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#C4A05A] font-medium">
                {restaurant.descriptor}
              </p>
              <p className="text-[11px] sm:text-xs tracking-[0.08em] text-[#F5EFE2]/70 uppercase">
                {restaurant.cityCountry}
              </p>
            </div>
          </div>

          <p className="font-display italic text-lg sm:text-xl text-[#C4A05A]">
            “{restaurant.tagline}”
          </p>
        </div>

        {/* Main Editorial Split: On mobile shows Welcome -> Featured Photos -> Menu Contents; on desktop Left (Welcome + Contents) & Right (Featured Photos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-12 lg:gap-y-7 pt-5 sm:pt-9 items-start">
          <div className="lg:col-span-6 lg:col-start-1 space-y-4 sm:space-y-5">
            <div className="space-y-2.5 sm:space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#C4A05A] font-medium">
                Digital Menu · Prices in {restaurant.currencyCode}
              </p>
              <h1 className="font-display text-[clamp(2rem,8.4vw,3.4rem)] font-semibold tracking-[0.015em] text-[#F5EFE2] leading-[1.03]">
                {restaurant.name}
              </h1>
              <div className="h-px w-16 bg-[#C4A05A]/75" aria-hidden="true" />
            </div>

            <div className="space-y-1.5 sm:space-y-2 max-w-xl">
              <h2 className="font-display italic text-xl sm:text-[1.65rem] text-[#F5EFE2]/95 font-normal">
                {restaurant.welcomeHeading}
              </h2>
              <p className="text-[15px] sm:text-base text-[#F5EFE2]/80 leading-relaxed">
                {restaurant.welcomeCopy}
              </p>
            </div>
          </div>

          {/* Curated Food & Coffee Photography Showcase */}
          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-center">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {featuredHighlights.map((highlight) => (
                <FeaturedPhotoPlate
                  key={highlight.id}
                  item={highlight}
                  onSelect={() => onSelectCategory(highlight.categoryId)}
                />
              ))}
            </div>
          </div>

          {/* Menu Index with Roman Numerals (I - VIII) and Full Category Names */}
          <div className="lg:col-span-6 lg:col-start-1 pt-1 sm:pt-0">
            <p className="text-xs uppercase tracking-[0.14em] text-[#C4A05A] font-medium mb-2.5">
              Menu Contents
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-[#C4A05A]/20">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="group min-h-[46px] py-2.5 flex items-center justify-between gap-3 border-b border-[#C4A05A]/15 text-left hover:border-[#C4A05A]/55 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
                >
                  <span className="flex items-baseline gap-3 min-w-0">
                    <span className="font-display text-sm font-semibold text-[#C4A05A] w-8 shrink-0">
                      {cat.romanNumeral}
                    </span>
                    <span className="text-[15px] sm:text-sm font-medium text-[#F5EFE2] group-hover:text-[#C4A05A] transition-colors truncate">
                      {cat.title}
                    </span>
                  </span>
                  <span className="text-xs text-[#F5EFE2]/55 tabular-nums shrink-0">
                    {cat.items.length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
