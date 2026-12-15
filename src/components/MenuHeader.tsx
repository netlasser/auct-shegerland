import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, List, Search, X } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import type { MenuCategory, MenuCategoryId } from '../types/menu';

interface MenuHeaderProps {
  headerRef?: React.RefObject<HTMLElement | null>;
  categories: MenuCategory[];
  activeCategoryId: MenuCategoryId | 'overview';
  isSearchOpen: boolean;
  searchQuery: string;
  onSelectOverview: () => void;
  onSelectCategory: (categoryId: MenuCategoryId) => void;
  onToggleSearch: () => void;
  onSearchChange: (value: string) => void;
}

const TAB_SPRING_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MenuHeader: React.FC<MenuHeaderProps> = ({
  headerRef,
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
  const hasMeasuredRef = useRef(false);
  const [isSectionsOpen, setIsSectionsOpen] = useState(false);
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    ready: boolean;
    animate: boolean;
  }>({ left: 0, width: 0, ready: false, animate: false });

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSectionsOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSectionsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSectionsOpen]);

  // Measure active tab bounds cleanly for the sliding gold indicator
  useLayoutEffect(() => {
    const container = scrollerRef.current;
    if (!container) return;

    const measure = (shouldAnimate: boolean) => {
      const activeEl = container.querySelector<HTMLElement>(
        `[data-nav-id="${activeCategoryId}"]`
      );
      if (!activeEl) return;

      const inset = 8;
      const nextLeft = activeEl.offsetLeft + inset;
      const nextWidth = Math.max(16, activeEl.offsetWidth - inset * 2);

      setIndicator({
        left: nextLeft,
        width: nextWidth,
        ready: true,
        animate: shouldAnimate,
      });
      hasMeasuredRef.current = true;
    };

    measure(hasMeasuredRef.current);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          measure(false);
        }
      });
    }

    if (typeof ResizeObserver === 'undefined') {
      const handleResize = () => measure(false);
      window.addEventListener('resize', handleResize);
      return () => {
        cancelled = true;
        window.removeEventListener('resize', handleResize);
      };
    }

    const resizeObserver = new ResizeObserver(() => measure(false));
    resizeObserver.observe(container);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
    };
  }, [activeCategoryId, categories]);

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

  const handleJumpOverview = () => {
    setIsSectionsOpen(false);
    onSelectOverview();
  };

  const handleJumpCategory = (categoryId: MenuCategoryId) => {
    setIsSectionsOpen(false);
    onSelectCategory(categoryId);
  };

  const isOverviewActive = activeCategoryId === 'overview' && !searchQuery;

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full bg-[#081B38]/96 backdrop-blur-md border-b border-[#C4A05A]/25 text-[#F5EFE2] pt-[env(safe-area-inset-top)]"
      >
        {/* Compact top bar with wordmark, Sections sheet trigger, and Search trigger */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 h-11 border-b border-[#C4A05A]/15">
          <button
            type="button"
            onClick={onSelectOverview}
            className="min-h-[44px] min-w-0 flex items-center text-left pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
            aria-label="Back to Shegerland Foodcraft home"
          >
            <span className="font-display text-[15px] sm:text-lg font-semibold tracking-[0.06em] sm:tracking-[0.1em] uppercase text-[#F5EFE2] truncate">
              Shegerland Foodcraft
            </span>
          </button>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsSectionsOpen(true)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 text-xs font-medium tracking-[0.08em] uppercase text-[#F5EFE2]/90 hover:text-[#C4A05A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
              aria-expanded={isSectionsOpen}
              aria-haspopup="dialog"
              aria-label="Open menu sections index"
            >
              <List className="w-4 h-4 text-[#C4A05A]" aria-hidden="true" />
              <span className="hidden min-[380px]:inline">Sections</span>
            </button>

            <button
              type="button"
              onClick={onToggleSearch}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-1.5 px-2.5 text-xs font-medium tracking-[0.08em] uppercase text-[#C4A05A] hover:text-[#F5EFE2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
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
        </div>

        {/* Expandable quick search bar (16px font on mobile prevents iOS Safari auto-zoom) */}
        {isSearchOpen && (
          <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 bg-[#0D1B2E] border-b border-[#C4A05A]/20">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#C4A05A] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search dishes, coffee, juices..."
                aria-label="Search menu items by name"
                className="w-full min-h-[44px] pl-9 pr-11 bg-[#081B38] border border-[#C4A05A]/35 rounded-sm text-base sm:text-sm text-[#F5EFE2] placeholder:text-[#F5EFE2]/45 focus:outline-none focus:border-[#C4A05A]"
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

        {/* Single-row horizontally scrollable navigation with smooth sliding gold indicator & subtle scale transitions */}
        <nav
          aria-label="Menu categories"
          className="relative max-w-6xl mx-auto px-2 sm:px-6 lg:px-8"
        >
          <div
            ref={scrollerRef}
            className="relative flex items-center gap-0.5 sm:gap-2 overflow-x-auto no-scrollbar touch-pan-x scroll-px-3 pr-6 sm:pr-0"
          >
            <motion.button
              type="button"
              data-nav-id="overview"
              onClick={onSelectOverview}
              animate={{ scale: isOverviewActive ? 1.03 : 1 }}
              whileHover={{ scale: isOverviewActive ? 1.03 : 1.015 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.18, ease: TAB_SPRING_EASE }}
              className={`min-h-[44px] px-2.5 sm:px-3 text-xs font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 origin-center transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A] ${
                isOverviewActive
                  ? 'text-[#C4A05A]'
                  : 'text-[#F5EFE2]/75 hover:text-[#F5EFE2]'
              }`}
            >
              All
            </motion.button>

            {categories.map((category) => {
              const isActive = activeCategoryId === category.id && !searchQuery;
              return (
                <motion.button
                  key={category.id}
                  type="button"
                  data-nav-id={category.id}
                  onClick={() => onSelectCategory(category.id)}
                  animate={{ scale: isActive ? 1.03 : 1 }}
                  whileHover={{ scale: isActive ? 1.03 : 1.015 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.18, ease: TAB_SPRING_EASE }}
                  className={`min-h-[44px] px-2.5 sm:px-3 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 flex items-center gap-1.5 origin-center transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A] ${
                    isActive
                      ? 'text-[#C4A05A]'
                      : 'text-[#F5EFE2]/80 hover:text-[#F5EFE2]'
                  }`}
                >
                  <span className="font-display text-xs font-semibold text-[#C4A05A]">
                    {category.romanNumeral}
                  </span>
                  <span className="text-[#C4A05A]/45" aria-hidden="true">
                    ·
                  </span>
                  <span>{category.title}</span>
                </motion.button>
              );
            })}

            {/* Compositor-only sliding underline indicator anchored inside the horizontal scroll strip */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-px origin-left bg-[#C4A05A]"
              initial={false}
              animate={{
                x: indicator.left,
                scaleX: indicator.width,
                opacity: indicator.ready && !searchQuery ? 1 : 0,
              }}
              transition={{
                x: { duration: indicator.animate ? 0.22 : 0, ease: TAB_SPRING_EASE },
                scaleX: { duration: indicator.animate ? 0.22 : 0, ease: TAB_SPRING_EASE },
                opacity: { duration: 0.15, ease: 'easeOut' },
              }}
            />
          </div>
          <div
            className="sm:hidden pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#081B38] to-transparent"
            aria-hidden="true"
          />
        </nav>
      </header>

      {/* Thumb-reachable Mobile Sections Sheet (and compact modal on larger viewports) */}
      {isSectionsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Jump to menu section"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#040E1E]/70 backdrop-blur-sm"
          onClick={() => setIsSectionsOpen(false)}
        >
          <div
            className="w-full sm:max-w-md bg-[#081B38] text-[#F5EFE2] border-t sm:border border-[#C4A05A]/35 rounded-t-2xl sm:rounded-sm shadow-2xl max-h-[82dvh] flex flex-col pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-10 h-1 bg-[#C4A05A]/40 rounded-full mx-auto mt-3 mb-1 sm:hidden"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#C4A05A]/20">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#C4A05A] font-medium">
                  Shegerland Foodcraft
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#F5EFE2] leading-tight">
                  Menu Sections
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsSectionsOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#C4A05A] hover:text-[#F5EFE2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
                aria-label="Close menu sections"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-2 divide-y divide-[#C4A05A]/15">
              <button
                type="button"
                onClick={handleJumpOverview}
                className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#C4A05A] w-8 shrink-0 font-medium">
                    Top
                  </span>
                  <span
                    className={`text-[15px] font-medium truncate ${
                      isOverviewActive ? 'text-[#C4A05A]' : 'text-[#F5EFE2]'
                    }`}
                  >
                    Menu Overview
                  </span>
                </span>
                {isOverviewActive && (
                  <Check className="w-4 h-4 text-[#C4A05A] shrink-0" aria-hidden="true" />
                )}
              </button>

              {categories.map((cat) => {
                const isActive = activeCategoryId === cat.id && !searchQuery;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleJumpCategory(cat.id)}
                    className="w-full min-h-[48px] py-2.5 flex items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
                  >
                    <span className="flex items-baseline gap-3 min-w-0">
                      <span className="font-display text-sm font-semibold text-[#C4A05A] w-8 shrink-0">
                        {cat.romanNumeral}
                      </span>
                      <span
                        className={`text-[15px] font-medium truncate ${
                          isActive ? 'text-[#C4A05A]' : 'text-[#F5EFE2]'
                        }`}
                      >
                        {cat.title}
                      </span>
                    </span>

                    <span className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-[#F5EFE2]/60 tabular-nums">
                        {cat.items.length}
                      </span>
                      {isActive && (
                        <Check className="w-4 h-4 text-[#C4A05A]" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </MotionConfig>
  );
};
