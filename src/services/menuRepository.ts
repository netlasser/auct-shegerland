import { SHEGERLAND_MENU_CATALOG } from '../data/shegerlandMenu';
import type { MenuCatalogData } from '../types/menu';

const STORAGE_KEY = 'shegerland_digital_menu_v1';

interface PersistedMenuOverrides {
  schemaVersion: number;
  availabilityByItemId: Record<string, boolean>;
}

function safeReadOverrides(): PersistedMenuOverrides | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as PersistedMenuOverrides;
    if (
      !parsed ||
      parsed.schemaVersion !== SHEGERLAND_MENU_CATALOG.schemaVersion ||
      typeof parsed.availabilityByItemId !== 'object'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function safeWriteOverrides(overrides: PersistedMenuOverrides): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    // Ignore storage quota or private-mode restrictions cleanly
  }
}

export interface MenuRepository {
  getCatalog(): MenuCatalogData;
  syncCatalogDefaults(): void;
  setItemAvailability(itemId: string, isAvailable: boolean): MenuCatalogData;
}

class LocalStorageMenuRepository implements MenuRepository {
  getCatalog(): MenuCatalogData {
    const overrides = safeReadOverrides();

    if (!overrides) {
      const initialOverrides: PersistedMenuOverrides = {
        schemaVersion: SHEGERLAND_MENU_CATALOG.schemaVersion,
        availabilityByItemId: {},
      };
      safeWriteOverrides(initialOverrides);
      return SHEGERLAND_MENU_CATALOG;
    }

    return {
      ...SHEGERLAND_MENU_CATALOG,
      categories: SHEGERLAND_MENU_CATALOG.categories.map((category) => ({
        ...category,
        items: category.items.map((item) => ({
          ...item,
          isAvailable:
            overrides.availabilityByItemId[item.id] !== undefined
              ? overrides.availabilityByItemId[item.id]
              : item.isAvailable,
        })),
      })),
    };
  }

  syncCatalogDefaults(): void {
    const existing = safeReadOverrides();
    if (!existing) {
      safeWriteOverrides({
        schemaVersion: SHEGERLAND_MENU_CATALOG.schemaVersion,
        availabilityByItemId: {},
      });
    }
  }

  setItemAvailability(itemId: string, isAvailable: boolean): MenuCatalogData {
    const existing = safeReadOverrides() ?? {
      schemaVersion: SHEGERLAND_MENU_CATALOG.schemaVersion,
      availabilityByItemId: {},
    };

    const next: PersistedMenuOverrides = {
      schemaVersion: SHEGERLAND_MENU_CATALOG.schemaVersion,
      availabilityByItemId: {
        ...existing.availabilityByItemId,
        [itemId]: isAvailable,
      },
    };

    safeWriteOverrides(next);
    return this.getCatalog();
  }
}

export const menuRepository: MenuRepository = new LocalStorageMenuRepository();
