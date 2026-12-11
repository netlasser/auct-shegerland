import React, { useState } from 'react';
import type { MenuCategory, MenuItem, SectionTheme } from '../types/menu';
import { MenuItemRow } from './MenuItemRow';

interface EditorialPlateProps {
  src: string;
  alt: string;
  aspectClass?: string;
  positionClass?: string;
  theme?: SectionTheme;
  className?: string;
}

const EditorialPlate: React.FC<EditorialPlateProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  positionClass = 'object-center',
  theme = 'ivory',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full ${aspectClass} rounded-sm border ${
          theme === 'navy'
            ? 'border-[#C4A05A]/30 bg-[#0D1B2E]'
            : 'border-[#081B38]/12 bg-[#EAE2D0]'
        } ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`w-full ${aspectClass} overflow-hidden rounded-sm border ${
        theme === 'navy'
          ? 'border-[#C4A05A]/30 bg-[#0D1B2E]'
          : 'border-[#081B38]/15 bg-[#EAE2D0]'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${positionClass}`}
      />
    </div>
  );
};

const CategoryHeader: React.FC<{
  romanNumeral: string;
  title: string;
  itemCount: number;
  theme: SectionTheme;
}> = ({ romanNumeral, title, itemCount, theme }) => {
  const isNavy = theme === 'navy';

  return (
    <div
      className={`pb-5 mb-7 border-b ${
        isNavy ? 'border-[#C4A05A]/30' : 'border-[#081B38]/15'
      } flex items-end justify-between gap-4`}
    >
      <div className="space-y-1.5 min-w-0">
        <div className="flex items-center gap-2.5">
          <span
            className="w-1.5 h-1.5 bg-[#C4A05A] rotate-45 shrink-0"
            aria-hidden="true"
          />
          <span
            className={`text-xs font-semibold uppercase tracking-[0.14em] ${
              isNavy ? 'text-[#C4A05A]' : 'text-[#8A6826]'
            }`}
          >
            Section {romanNumeral}
          </span>
        </div>

        <h2
          className={`font-display text-3xl sm:text-[2.5rem] font-semibold tracking-[0.01em] leading-tight ${
            isNavy ? 'text-[#F5EFE2]' : 'text-[#081B38]'
          }`}
        >
          {title}
        </h2>
      </div>

      <span
        className={`text-xs font-medium tabular-nums shrink-0 pb-1 ${
          isNavy ? 'text-[#F5EFE2]/65' : 'text-[#081B38]/60'
        }`}
      >
        {itemCount} {itemCount === 1 ? 'item' : 'items'}
      </span>
    </div>
  );
};

const SubcategoryTitleBar: React.FC<{
  title: string;
  count: number;
  theme: SectionTheme;
}> = ({ title, count, theme }) => {
  const isNavy = theme === 'navy';
  return (
    <div
      className={`flex items-baseline justify-between border-b pb-2.5 mb-3 ${
        isNavy ? 'border-[#C4A05A]/40' : 'border-[#C4A05A]/55'
      }`}
    >
      <h3
        className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] ${
          isNavy ? 'text-[#C4A05A]' : 'text-[#8A6826]'
        }`}
      >
        {title}
      </h3>
      <span
        className={`text-xs tabular-nums ${
          isNavy ? 'text-[#F5EFE2]/55' : 'text-[#081B38]/55'
        }`}
      >
        {count}
      </span>
    </div>
  );
};

const ItemsGrid: React.FC<{
  items: MenuItem[];
  theme: SectionTheme;
  columns?: 1 | 2;
}> = ({ items, theme, columns = 2 }) => (
  <div
    className={
      columns === 2
        ? 'grid grid-cols-1 md:grid-cols-2 gap-x-10'
        : 'grid grid-cols-1'
    }
  >
    {items.map((menuItem) => (
      <MenuItemRow key={menuItem.id} item={menuItem} theme={theme} />
    ))}
  </div>
);

interface MenuCategorySectionProps {
  category: MenuCategory;
}

export const MenuCategorySection: React.FC<MenuCategorySectionProps> = ({
  category,
}) => {
  const isNavy = category.theme === 'navy';
  const sectionBg = isNavy
    ? 'bg-[#081B38] text-[#F5EFE2]'
    : 'bg-[#F5EFE2] text-[#081B38]';

  const getSub = (id: string) =>
    category.subcategories?.find((s) => s.id === id);

  const getItemsBySub = (title: string) =>
    category.items.filter((i) => i.subcategory === title);

  // II. Salads, Wraps and Snacks — pairs Salads + Wraps cleanly beside the Salads/Wraps plate, and Snacks beside the Burger plate
  if (category.id === 'salads-wraps-snacks') {
    const saladsMeta = getSub('salads');
    const snacksMeta = getSub('snacks');
    const saladItems = getItemsBySub('Salads');
    const wrapItems = getItemsBySub('Wraps');
    const snackItems = getItemsBySub('Snacks');

    return (
      <section
        id={`cat-${category.id}`}
        data-category-section={category.id}
        aria-label={category.title}
        className={`${sectionBg} border-b border-[#081B38]/12`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <CategoryHeader
            romanNumeral={category.romanNumeral}
            title={category.title}
            itemCount={category.items.length}
            theme="ivory"
          />

          <div className="space-y-12">
            {/* Group A: 3-bowl Salads gallery paired cleanly beside Salads & Wraps */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {saladsMeta?.gallery && saladsMeta.gallery.length > 0 ? (
                <div className="lg:col-span-6 grid grid-cols-3 gap-2.5 sm:gap-3.5">
                  {saladsMeta.gallery.map((plate) => (
                    <EditorialPlate
                      key={plate.imageUrl}
                      src={plate.imageUrl}
                      alt={plate.imageAlt}
                      aspectClass="aspect-[3/4] lg:aspect-[3/5]"
                      positionClass={plate.imagePosition}
                      theme="ivory"
                    />
                  ))}
                </div>
              ) : (
                saladsMeta?.imageUrl &&
                saladsMeta?.imageAlt && (
                  <div className="lg:col-span-4">
                    <EditorialPlate
                      src={saladsMeta.imageUrl}
                      alt={saladsMeta.imageAlt}
                      aspectClass="aspect-[4/3] lg:aspect-[4/5]"
                      positionClass={saladsMeta.imagePosition}
                      theme="ivory"
                    />
                  </div>
                )
              )}

              <div
                className={`${
                  saladsMeta?.gallery && saladsMeta.gallery.length > 0
                    ? 'lg:col-span-6'
                    : 'lg:col-span-8'
                } grid grid-cols-1 sm:grid-cols-2 gap-8 items-start`}
              >
                <div>
                  <SubcategoryTitleBar
                    title="Salads"
                    count={saladItems.length}
                    theme="ivory"
                  />
                  <ItemsGrid items={saladItems} theme="ivory" columns={1} />
                </div>

                <div>
                  <SubcategoryTitleBar
                    title="Wraps"
                    count={wrapItems.length}
                    theme="ivory"
                  />
                  <ItemsGrid items={wrapItems} theme="ivory" columns={1} />
                </div>
              </div>
            </div>

            {/* Group B: Snacks (12 items) matches square burger plate height */}
            <div className="pt-2">
              <SubcategoryTitleBar
                title="Snacks"
                count={snackItems.length}
                theme="ivory"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center mt-5">
                {snacksMeta?.imageUrl && snacksMeta?.imageAlt && (
                  <div className="lg:col-span-4">
                    <EditorialPlate
                      src={snacksMeta.imageUrl}
                      alt={snacksMeta.imageAlt}
                      aspectClass="aspect-[4/3] lg:aspect-square"
                      positionClass={snacksMeta.imagePosition}
                      theme="ivory"
                    />
                  </div>
                )}
                <div className="lg:col-span-8">
                  <ItemsGrid items={snackItems} theme="ivory" columns={2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // III. Ethiopian National Dishes — Side-by-side authentic plates matched closely to the 10-dish 2-column ledger
  if (category.id === 'ethiopian-national-dishes') {
    return (
      <section
        id={`cat-${category.id}`}
        data-category-section={category.id}
        aria-label={category.title}
        className={`${sectionBg} border-b border-[#C4A05A]/25`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <CategoryHeader
            romanNumeral={category.romanNumeral}
            title={category.title}
            itemCount={category.items.length}
            theme="navy"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
              {category.imageUrl && category.imageAlt && (
                <EditorialPlate
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  aspectClass="aspect-[3/4]"
                  positionClass={category.imagePosition}
                  theme="navy"
                />
              )}
              {category.secondaryImageUrl && category.secondaryImageAlt && (
                <EditorialPlate
                  src={category.secondaryImageUrl}
                  alt={category.secondaryImageAlt}
                  aspectClass="aspect-[3/4]"
                  positionClass={category.secondaryImagePosition}
                  theme="navy"
                />
              )}
            </div>

            <div className="lg:col-span-7">
              <ItemsGrid items={category.items} theme="navy" columns={2} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // IV. Pasta and Pizza — 3-plate Italian kitchen spread (Pizza | Lasagna | Pasta) above symmetric Pasta & Pizza columns
  if (category.id === 'pasta-pizza') {
    const pastaItems = getItemsBySub('Pasta');
    const pizzaItems = getItemsBySub('Pizza');

    return (
      <section
        id={`cat-${category.id}`}
        data-category-section={category.id}
        aria-label={category.title}
        className={`${sectionBg} border-b border-[#081B38]/12`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <CategoryHeader
            romanNumeral={category.romanNumeral}
            title={category.title}
            itemCount={category.items.length}
            theme="ivory"
          />

          {category.gallery && category.gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-9">
              {category.gallery.map((plate) => (
                <EditorialPlate
                  key={plate.imageUrl}
                  src={plate.imageUrl}
                  alt={plate.imageAlt}
                  aspectClass="aspect-[3/4] sm:aspect-[4/5]"
                  positionClass={plate.imagePosition}
                  theme="ivory"
                />
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div>
              <SubcategoryTitleBar
                title="Pasta"
                count={pastaItems.length}
                theme="ivory"
              />
              <ItemsGrid items={pastaItems} theme="ivory" columns={1} />
            </div>

            <div>
              <SubcategoryTitleBar
                title="Pizza"
                count={pizzaItems.length}
                theme="ivory"
              />
              <ItemsGrid items={pizzaItems} theme="ivory" columns={1} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // VII. Beverages — Warm Ivory (Juices & Smoothies | Mojitos & Cold Beverages) + Midnight Navy (Hot Beverages & Soft Drinks)
  if (category.id === 'beverages') {
    const juicesMeta = getSub('juices-smoothies');
    const mojitosMeta = getSub('mojitos');
    const hotMeta = getSub('hot-beverages');
    const softMeta = getSub('soft-drinks');

    const juiceItems = getItemsBySub('Juices & Smoothies');
    const mojitoItems = getItemsBySub('Mojitos');
    const coldItems = getItemsBySub('Cold Beverages');
    const hotItems = getItemsBySub('Hot Beverages');
    const softItems = getItemsBySub('Soft Drinks');

    return (
      <section
        id={`cat-${category.id}`}
        data-category-section={category.id}
        aria-label={category.title}
        className="border-b border-[#C4A05A]/25"
      >
        {/* Part 1: Juices & Smoothies (8) alongside Mojitos (4) + Cold Beverages (4) */}
        <div className="bg-[#F5EFE2] text-[#081B38]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <CategoryHeader
              romanNumeral={category.romanNumeral}
              title={category.title}
              itemCount={category.items.length}
              theme="ivory"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
              {/* Left column: Juices & Smoothies */}
              <div>
                <SubcategoryTitleBar
                  title="Juices & Smoothies"
                  count={juiceItems.length}
                  theme="ivory"
                />
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start mt-5">
                  {juicesMeta?.imageUrl && juicesMeta?.imageAlt && (
                    <div className="sm:col-span-5">
                      <EditorialPlate
                        src={juicesMeta.imageUrl}
                        alt={juicesMeta.imageAlt}
                        aspectClass="aspect-[4/5] sm:aspect-[3/5]"
                        positionClass={juicesMeta.imagePosition}
                        theme="ivory"
                      />
                    </div>
                  )}
                  <div className="sm:col-span-7">
                    <ItemsGrid items={juiceItems} theme="ivory" columns={1} />
                  </div>
                </div>
              </div>

              {/* Right column: Mojitos & Cold Beverages share the chilled glass photography side */}
              <div>
                <SubcategoryTitleBar
                  title="Mojitos"
                  count={mojitoItems.length}
                  theme="ivory"
                />
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start mt-5">
                  {mojitosMeta?.imageUrl && mojitosMeta?.imageAlt && (
                    <div className="sm:col-span-5">
                      <EditorialPlate
                        src={mojitosMeta.imageUrl}
                        alt={mojitosMeta.imageAlt}
                        aspectClass="aspect-[4/5] sm:aspect-[3/5]"
                        positionClass={mojitosMeta.imagePosition}
                        theme="ivory"
                      />
                    </div>
                  )}
                  <div className="sm:col-span-7 space-y-6">
                    <ItemsGrid items={mojitoItems} theme="ivory" columns={1} />

                    <div>
                      <SubcategoryTitleBar
                        title="Cold Beverages"
                        count={coldItems.length}
                        theme="ivory"
                      />
                      <ItemsGrid items={coldItems} theme="ivory" columns={1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Hot Beverages (16) & Soft Drinks (3) on Midnight Navy */}
        <div className="bg-[#081B38] text-[#F5EFE2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
            {/* Hot Beverages */}
            <div>
              <SubcategoryTitleBar
                title="Hot Beverages"
                count={hotItems.length}
                theme="navy"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center mt-5">
                {hotMeta?.imageUrl && hotMeta?.imageAlt && (
                  <div className="lg:col-span-5">
                    <EditorialPlate
                      src={hotMeta.imageUrl}
                      alt={hotMeta.imageAlt}
                      aspectClass="aspect-[16/9] lg:aspect-[16/10]"
                      positionClass={hotMeta.imagePosition}
                      theme="navy"
                    />
                  </div>
                )}
                <div className="lg:col-span-7">
                  <ItemsGrid items={hotItems} theme="navy" columns={2} />
                </div>
              </div>
            </div>

            {/* Soft Drinks — pairs compactly with authentic Soft Drinks spread from PDF p.10 */}
            <div>
              <SubcategoryTitleBar
                title="Soft Drinks"
                count={softItems.length}
                theme="navy"
              />
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 lg:gap-10 items-center mt-5">
                {softMeta?.imageUrl && softMeta?.imageAlt && (
                  <div className="sm:col-span-4 lg:col-span-3">
                    <EditorialPlate
                      src={softMeta.imageUrl}
                      alt={softMeta.imageAlt}
                      aspectClass="aspect-[4/3]"
                      positionClass={softMeta.imagePosition}
                      theme="navy"
                      className="max-w-[280px] sm:max-w-none"
                    />
                  </div>
                )}
                <div className="sm:col-span-8 lg:col-span-9">
                  <ItemsGrid items={softItems} theme="navy" columns={1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={`cat-${category.id}`}
      data-category-section={category.id}
      aria-label={category.title}
      className={`${sectionBg} border-b ${
        isNavy ? 'border-[#C4A05A]/25' : 'border-[#081B38]/12'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <CategoryHeader
          romanNumeral={category.romanNumeral}
          title={category.title}
          itemCount={category.items.length}
          theme={category.theme}
        />

        {/* V. Main Dishes and Soups */}
        {category.subcategories && category.subcategories.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {category.imageUrl && category.imageAlt && (
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <EditorialPlate
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  aspectClass="aspect-[4/3] lg:aspect-[4/5]"
                  positionClass={category.imagePosition}
                  theme={category.theme}
                />
              </div>
            )}
            <div className="lg:col-span-8 space-y-10">
              {category.subcategories.map((sub) => {
                const subItems = getItemsBySub(sub.title);
                return (
                  <div key={sub.id}>
                    <SubcategoryTitleBar
                      title={sub.title}
                      count={subItems.length}
                      theme={category.theme}
                    />
                    <ItemsGrid
                      items={subItems}
                      theme={category.theme}
                      columns={sub.id === 'soups' ? 1 : 2}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : category.id === 'extras' ? (
          /* VI. Extras: Full uncropped 4:3 table spread balanced neatly beside the 8-item ledger */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {category.imageUrl && category.imageAlt && (
              <div className="lg:col-span-5">
                <EditorialPlate
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  aspectClass="aspect-[4/3]"
                  positionClass={category.imagePosition}
                  theme={category.theme}
                />
              </div>
            )}
            <div className="lg:col-span-7">
              <ItemsGrid items={category.items} theme={category.theme} />
            </div>
          </div>
        ) : category.id === 'desserts' ? (
          /* VIII. Desserts: 16:10 bakery spread balanced beside the 9 pastry items */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {category.imageUrl && category.imageAlt && (
              <div className="lg:col-span-5">
                <EditorialPlate
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  aspectClass="aspect-[16/9] lg:aspect-[16/10]"
                  positionClass={category.imagePosition}
                  theme={category.theme}
                />
              </div>
            )}
            <div className="lg:col-span-7">
              <ItemsGrid items={category.items} theme={category.theme} />
            </div>
          </div>
        ) : (
          /* I. Breakfast: 20 items alongside curated 2x2 Breakfast photography grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {category.gallery && category.gallery.length > 0 ? (
              <div className="lg:col-span-5 lg:sticky lg:top-28 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
                {category.gallery.map((plate) => (
                  <EditorialPlate
                    key={plate.imageUrl}
                    src={plate.imageUrl}
                    alt={plate.imageAlt}
                    aspectClass="aspect-[4/5]"
                    positionClass={plate.imagePosition}
                    theme={category.theme}
                  />
                ))}
              </div>
            ) : (
              category.imageUrl &&
              category.imageAlt && (
                <div className="lg:col-span-4 lg:sticky lg:top-28">
                  <EditorialPlate
                    src={category.imageUrl}
                    alt={category.imageAlt}
                    aspectClass="aspect-[4/3] lg:aspect-[4/5]"
                    positionClass={category.imagePosition}
                    theme={category.theme}
                  />
                </div>
              )
            )}
            <div
              className={
                category.gallery && category.gallery.length > 0
                  ? 'lg:col-span-7'
                  : 'lg:col-span-8'
              }
            >
              <ItemsGrid items={category.items} theme={category.theme} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
