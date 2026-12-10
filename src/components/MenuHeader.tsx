import React, { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import type { MenuCategory, MenuCategoryId } from '../types/menu';

interface MenuHeaderProps {
  categories: MenuCategory[];
  activeCategoryId: MenuCategoryId | 'overview';
  isSearchOpen: boolean;
  searchQuery: string;
  onSelectOverview: () => void;
  onSelectCategory: (categoryId: MenuCategoryId) => void;
  onToggleSearch: () => void;
  onSearchChange: (value: string) => void;
}

export const MenuHeader: React.FC<MenuHeaderProps> = ({
  categories,
  activeCategoryId,
  isSearchOpen,
  searchQuery,
  onSelectOverview,
  onSelectCategory,
  onToggleSearch,
  onSearchChange,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const container = scrollerRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(
      `[data-nav-id="${activeCategoryId}"]`
    );
    if (activeEl) {
      const targetLeft =
        activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
  }, [activeCategoryId]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#081B38]/96 backdrop-blur-md border-b border-[#C4A05A]/25 text-[#F5EFE2]">
      {/* Restrained typographic header without redundant logo repetition */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-11 border-b border-[#C4A05A]/15">
        <button
          type="button"
          onClick={onSelectOverview}
          className="min-h-[44px] flex items-center text-left pr-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
          aria-label="Back to Shegerland Foodcraft home"
        >
          <span className="font-display text-base sm:text-lg font-semibold tracking-[0.1em] uppercase text-[#F5EFE2] whitespace-nowrap">
            Shegerland Foodcraft
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleSearch}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-2 px-2 text-xs font-medium tracking-[0.1em] uppercase text-[#C4A05A] hover:text-[#F5EFE2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
          aria-expanded={isSearchOpen}
          aria-label={isSearchOpen ? 'Close menu search' : 'Search menu items'}
        >
          {isSearchOpen ? (
            <>
              <X className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Close</span>
            </>
          ) : (
            <>
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </>
          )}
        </button>
      </div>

      {/* Expandable quick search bar */}
      {isSearchOpen && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 bg-[#0D1B2E] border-b border-[#C4A05A]/20">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#C4A05A] absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dishes, coffee, juices..."
              aria-label="Search menu items by name"
              className="w-full min-h-[44px] pl-9 pr-11 bg-[#081B38] border border-[#C4A05A]/35 rounded-sm text-sm text-[#F5EFE2] placeholder:text-[#F5EFE2]/45 focus:outline-none focus:border-[#C4A05A]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-0 text-[#C4A05A] hover:text-[#F5EFE2]"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Single-row horizontally scrollable navigation with Roman numerals and full approved category names */}
      <nav
        aria-label="Menu categories"
        className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8"
      >
        <div
          ref={scrollerRef}
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            data-nav-id="overview"
            onClick={onSelectOverview}
            className={`min-h-[44px] px-3 text-xs font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 border-b-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A] ${
              activeCategoryId === 'overview' && !searchQuery
                ? 'border-[#C4A05A] text-[#C4A05A]'
                : 'border-transparent text-[#F5EFE2]/75 hover:text-[#F5EFE2]'
            }`}
          >
            All
          </button>

          {categories.map((category) => {
            const isActive = activeCategoryId === category.id && !searchQuery;
            return (
              <button
                key={category.id}
                type="button"
                data-nav-id={category.id}
                onClick={() => onSelectCategory(category.id)}
                className={`min-h-[44px] px-3 text-xs sm:text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 flex items-center gap-1.5 border-b-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A] ${
                  isActive
                    ? 'border-[#C4A05A] text-[#C4A05A]'
                    : 'border-transparent text-[#F5EFE2]/80 hover:text-[#F5EFE2]'
                }`}
              >
                <span className="font-display text-xs font-semibold text-[#C4A05A]">
                  {category.romanNumeral}
                </span>
                <span className="text-[#C4A05A]/45" aria-hidden="true">
                  ·
                </span>
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
