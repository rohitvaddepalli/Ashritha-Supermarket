import type { StoreEntry } from '@/data/site';

export const ALL_AREAS_VALUE = 'all';

export function getStoreAreas(stores: readonly StoreEntry[]): string[] {
  const unique = new Set<string>();
  for (const store of stores) {
    unique.add(store.area);
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export function filterStores(
  stores: readonly StoreEntry[],
  query: string,
  selectedArea: string,
): StoreEntry[] {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedArea = selectedArea.trim().toLowerCase();

  return stores.filter((store) => {
    const matchesArea =
      !normalizedArea ||
      normalizedArea === ALL_AREAS_VALUE ||
      store.area.toLowerCase() === normalizedArea;

    if (!matchesArea) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      store.name,
      store.area,
      store.areaLabel,
      store.summary,
      store.atmosphereNote,
      ...store.departmentFocus,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function formatResultCount(count: number, total: number): string {
  if (count === 0) {
    return 'No sample stores match your search';
  }
  if (count === total) {
    return `Showing all ${total} sample ${total === 1 ? 'store' : 'stores'}`;
  }
  return `Showing ${count} of ${total} sample ${total === 1 ? 'store' : 'stores'}`;
}
