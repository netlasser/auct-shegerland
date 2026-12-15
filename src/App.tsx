import React, { useEffect, useMemo, useRef, useState } from 'react';
import { HeroOverview } from './components/HeroOverview';
import { MenuCategorySection } from './components/MenuCategorySection';
import { MenuFooter } from './components/MenuFooter';
import { MenuHeader } from './components/MenuHeader';
import { MenuItemRow } from './components/MenuItemRow';
import { SearchBar } from './components/SearchBar';
import { menuRepository } from './services/menuRepository';
import type { MenuCategoryId } from './types/menu';

export default function App() {
  const [catalog] = useState(() => menuRepository.getCatalog());
  const [activeCategoryId, setActiveCategoryId] = useState<MenuCategoryId | 'overview'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isHeaderSearchOpen, setIsHeaderSearchOpen] = useState(false);
  const [pendingCategoryId, setPendingCategoryId] = useState<MenuCategoryId | null>(null);
  const [headerHeight, setHeaderHeight] = useState(92);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    menuRepository.syncCatalogDefaults();
  }, []);

  // Keep CSS scroll-margin-top and scroll-spy synced with exact sticky header height across mobile/desktop
  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const updateHeight = () => {
      const measured = Math.ceil(headerEl.getBoundingClientRect().height);
      if (measured > 0) {
        setHeaderHeight(measured);
        document.documentElement.style.setProperty(
          '--sticky-header-height',
          `${measured}px`
        );
      }
    };

    updateHeight();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateHeight);
      return () => window.removeEventListener('resize', updateHeight);
    }

    const observer = new ResizeObserver(updateHeight);
    observer.observe(headerEl);
    return () => observer.disconnect();
  }, [isHeaderSearchOpen]);

  const totalItemsCount = useMemo(
    () => catalog.categories.reduce((sum, cat) => sum + cat.items.length, 0),
    [catalog]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const filteredSections = useMemo(() => {
    if (!isSearching) {
      return [];
    }

    return catalog.categories
      .map((category) => {
        const matches = category.items.filter((item) =>
          item.name.toLowerCase().includes(normalizedQuery)
        );
        return {
          category,
          items: matches,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [catalog.categories, isSearching, normalizedQuery]);

  const searchMatchCount = useMemo(
    () => filteredSections.reduce((sum, group) => sum + group.items.length, 0),
    [filteredSections]
  );

  // Scroll-spy keeps the sticky category bar synced during natural one-handed browsing
  useEffect(() => {
    if (isSearching || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-category-section]')
    );
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const catId = visible[0].target.getAttribute(
            'data-category-section'
          ) as MenuCategoryId | null;
          if (catId) {
            setActiveCategoryId(catId);
          }
        } else if (window.scrollY < 260) {
          setActiveCategoryId('overview');
        }
      },
      {
        rootMargin: `-${headerHeight + 14}px 0px -65% 0px`,
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScrollTop = () => {
      if (window.scrollY < 200) {
        setActiveCategoryId('overview');
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [isSearching, headerHeight]);

  // Execute deferred scroll cleanly once search mode closes and sections are mounted
  useEffect(() => {
    if (!pendingCategoryId || isSearching) return;

    const rafId = requestAnimationFrame(() => {
      const target = document.getElementById(`cat-${pendingCategoryId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingCategoryId(null);
    });

    return () => cancelAnimationFrame(rafId);
  }, [pendingCategoryId, isSearching]);

  const scrollToTop = () => {
    setSearchQuery('');
    setIsHeaderSearchOpen(false);
    setPendingCategoryId(null);
    setActiveCategoryId('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCategory = (categoryId: MenuCategoryId) => {
    setSearchQuery('');
    setIsHeaderSearchOpen(false);
    setActiveCategoryId(categoryId);
    setPendingCategoryId(categoryId);
  };

  return (
    <div className="min-h-dvh flex flex-col overflow-x-clip bg-[#F5EFE2] text-[#081B38]">
      <MenuHeader
        headerRef={headerRef}
        categories={catalog.categories}
        activeCategoryId={activeCategoryId}
        isSearchOpen={isHeaderSearchOpen}
        searchQuery={searchQuery}
        onSelectOverview={scrollToTop}
        onSelectCategory={scrollToCategory}
        onToggleSearch={() => setIsHeaderSearchOpen((prev) => !prev)}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {!isSearching && (
          <HeroOverview
            restaurant={catalog.restaurant}
            categories={catalog.categories}
            featuredHighlights={catalog.featuredHighlights}
            onSelectCategory={scrollToCategory}
          />
        )}

        <SearchBar
          query={searchQuery}
          matchCount={searchMatchCount}
          totalCount={totalItemsCount}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery('')}
        />

        {isSearching ? (
          <section
            aria-label="Search results"
            className="bg-[#F5EFE2] text-[#081B38] py-8 sm:py-12 min-h-[55vh]"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              {filteredSections.length > 0 ? (
                <div className="space-y-10">
                  {filteredSections.map(({ category, items }) => (
                    <div key={category.id}>
                      <div className="flex items-baseline justify-between border-b border-[#C4A05A]/55 pb-2 mb-2">
                        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#081B38]">
                          <span className="text-[#8A6826] mr-2">
                            {category.romanNumeral}.
                          </span>
                          {category.title}
                        </h2>
                        <span className="text-xs text-[#081B38]/65 tabular-nums">
                          {items.length} {items.length === 1 ? 'match' : 'matches'}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                        {items.map((item) => (
                          <MenuItemRow
                            key={item.id}
                            item={item}
                            theme="ivory"
                            showThumbnail
                            showSubcategory
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center max-w-md mx-auto space-y-4">
                  <p className="font-display text-3xl text-[#081B38]">
                    No dishes found
                  </p>
                  <p className="text-sm text-[#081B38]/70 leading-relaxed">
                    No menu items matched “{searchQuery.trim()}”. Try another dish name or browse all 8 categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="min-h-[44px] px-5 bg-[#081B38] text-[#F5EFE2] text-xs uppercase tracking-[0.16em] rounded-sm hover:bg-[#0D1B2E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A05A]"
                  >
                    View full menu
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <div>
            {catalog.categories.map((category) => (
              <MenuCategorySection key={category.id} category={category} />
            ))}
          </div>
        )}
      </main>

      <MenuFooter restaurant={catalog.restaurant} onScrollToTop={scrollToTop} />
    </div>
  );
}
