
const STORAGE_KEY = "sky-diary-recent-searches";
const MAX_ITEMS = 5;

export function getRecentSearches() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(cityName) {
  try {
    const existing = getRecentSearches();
    const filtered = existing.filter((c) => c.toLowerCase() !== cityName.toLowerCase());
    const updated = [cityName, ...filtered].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return getRecentSearches();
  }
}
