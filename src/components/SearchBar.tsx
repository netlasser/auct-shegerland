import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  query: string;
  matchCount: number;
  totalCount: number;
  onChange: (value: string) => void;
  onClear: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  matchCount,
  totalCount,
  onChange,
  onClear,
}) => {
  const isFiltering = query.trim().length > 0;

  return (
    <section
      aria-label="Search the menu"
      className="bg-[#EFE7D6] border-b border-[#081B38]/12"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-[#081B38]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={query}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Find a dish or drink (e.g. Shiro, Pizza, Macchiato)..."
              aria-label="Search menu items by name"
              className="w-full min-h-[44px] pl-10 pr-11 bg-[#F8F4EC] border border-[#081B38]/20 rounded-sm text-base sm:text-sm text-[#081B38] placeholder:text-[#081B38]/55 focus:outline-none focus:border-[#081B38] focus:ring-1 focus:ring-[#C4A05A]"
            />
            {isFiltering && (
              <button
                type="button"
                onClick={onClear}
                aria-label="Clear menu search"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 text-[#081B38]/65 hover:text-[#081B38]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-[13px] text-[#081B38]/75 tabular-nums">
            {isFiltering
              ? `Showing ${matchCount} of ${totalCount} items`
              : `${totalCount} items across 8 categories · Prices in ETB`}
          </p>
        </div>
      </div>
    </section>
  );
};
