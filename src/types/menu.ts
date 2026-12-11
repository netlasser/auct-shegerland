export type MenuCategoryId =
  | 'breakfast'
  | 'salads-wraps-snacks'
  | 'ethiopian-national-dishes'
  | 'pasta-pizza'
  | 'main-dishes-soups'
  | 'extras'
  | 'beverages'
  | 'desserts';

export type SectionTheme = 'ivory' | 'navy';

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  subcategory?: string;
  name: string;
  price: number;
  currency: 'ETB';
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  isAvailable: boolean;
  dietaryTag?: 'Fasting';
}

export interface MenuPhotoPlate {
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface MenuSubcategoryMeta {
  id: string;
  title: string;
  theme?: SectionTheme;
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: string;
  gallery?: MenuPhotoPlate[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  order: number;
  romanNumeral: string;
  title: string;
  shortLabel: string;
  theme: SectionTheme;
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: string;
  secondaryImageUrl?: string;
  secondaryImageAlt?: string;
  secondaryImagePosition?: string;
  gallery?: MenuPhotoPlate[];
  subcategories?: MenuSubcategoryMeta[];
  items: MenuItem[];
}

export interface FeaturedHighlight {
  id: string;
  romanNumeral: string;
  title: string;
  categoryTitle: string;
  categoryId: MenuCategoryId;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface RestaurantProfile {
  name: string;
  descriptor: string;
  tagline: string;
  cityLabel: string;
  welcomeHeading: string;
  welcomeCopy: string;
  location: string;
  cityCountry: string;
  phone: string;
  currencyCode: 'ETB';
  logoUrl: string;
  closingHeadline: string;
  closingNote: string;
}

export interface MenuCatalogData {
  schemaVersion: number;
  updatedAt: string;
  restaurant: RestaurantProfile;
  featuredHighlights: FeaturedHighlight[];
  categories: MenuCategory[];
}
