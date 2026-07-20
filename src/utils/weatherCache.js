
const CACHE_KEY = "sky-diary-weather-cache";

export function saveWeatherCache({ current, hourly, daily, aqi }) {
  try {
    const payload = { current, hourly, daily, aqi, savedAt: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
  }
}

export function loadWeatherCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
