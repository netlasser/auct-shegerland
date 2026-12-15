import React, { useState } from 'react';
import type { MenuItem, SectionTheme } from '../types/menu';

interface MenuItemRowProps {
  item: MenuItem;
  theme?: SectionTheme;
  showThumbnail?: boolean;
  showSubcategory?: boolean;
}

export const MenuItemRow: React.FC<MenuItemRowProps> = ({
  item,
  theme = 'ivory',
  showThumbnail = false,
  showSubcategory = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isNavy = theme === 'navy';

  const borderClass = isNavy ? 'border-[#C4A05A]/20' : 'border-[#081B38]/12';
  const titleClass = isNavy ? 'text-[#F5EFE2]' : 'text-[#081B38]';
  const mutedClass = isNavy ? 'text-[#F5EFE2]/65' : 'text-[#081B38]/65';
  const priceClass = isNavy ? 'text-[#C4A05A]' : 'text-[#081B38]';
  const currencyClass = isNavy ? 'text-[#C4A05A]/80' : 'text-[#081B38]/60';
  const fastingClass = isNavy ? 'text-[#C4A05A]' : 'text-[#124E57]';

  const formattedPrice = item.price.toLocaleString('en-US');

  return (
    <div
      className={`py-3.5 sm:py-4 border-b ${borderClass} flex items-start justify-between gap-3 sm:gap-5 ${
        !item.isAvailable ? 'opacity-55' : ''
      }`}
    >
      <div className="flex items-start gap-3.5 min-w-0 flex-1">
        {showThumbnail && item.imageUrl && !imgFailed && (
          <img
            src={item.imageUrl}
            alt={item.imageAlt ?? item.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-16 h-16 rounded-sm object-cover shrink-0 border border-[#C4A05A]/30 bg-[#0D1B2E]"
          />
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h4 className={`text-[15px] sm:text-base font-medium leading-snug ${titleClass}`}>
              {item.name}
            </h4>

            {item.dietaryTag && (
              <span className={`text-xs font-medium ${fastingClass}`}>
                · {item.dietaryTag}
              </span>
            )}

            {!item.isAvailable && (
              <span className={`text-xs italic ${mutedClass}`}>
                · Unavailable
              </span>
            )}
          </div>

          {showSubcategory && item.subcategory && (
            <p className={`text-xs mt-1 ${mutedClass}`}>
              {item.subcategory}
            </p>
          )}

          {item.description && (
            <p className={`text-xs sm:text-sm leading-relaxed mt-1 ${mutedClass}`}>
              {item.description}
            </p>
          )}
        </div>
      </div>

      <div className="shrink-0 text-right pt-0.5 whitespace-nowrap">
        <span className={`text-[15px] sm:text-base font-semibold tabular-nums ${priceClass}`}>
          {formattedPrice}
        </span>{' '}
        <span className={`text-xs font-medium uppercase tracking-[0.04em] ${currencyClass}`}>
          {item.currency}
        </span>
      </div>
    </div>
  );
};
