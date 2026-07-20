import { useState, useCallback } from "react";
import axios from "axios";
import { saveWeatherCache, loadWeatherCache } from "../utils/weatherCache";

const PROXY_URL = "/api/weather";

export function useWeather() {
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [aqi, setAqi] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchWeather = useCallback(async ({ city, lat, lon }) => {
    setLoading(true);
    setError(null);

    if (!navigator.onLine) {
      const cached = loadWeatherCache();
      if (cached) {
        setCurrent(cached.current);
        setHourly(cached.hourly);
        setDaily(cached.daily);
        setAqi(cached.aqi);
        setIsOffline(true);
        setLastUpdated(cached.savedAt);
        setLoading(false);
      } else {
        setError("You're offline and no saved weather data is available yet. Connect to the internet once to load data.");
        setLoading(false);
      }
      return;
    }

    try {
      const locationParams = city ? { q: city } : { lat, lon };

      const [currentRes, forecastRes] = await Promise.all([
        axios.get(PROXY_URL, { params: { type: "weather", ...locationParams, units: "metric" } }),
        axios.get(PROXY_URL, { params: { type: "forecast", ...locationParams, units: "metric" } }),
      ]);

      setCurrent(currentRes.data);
      setHourly(forecastRes.data.list.slice(0, 8));

      const grouped = {};
      forecastRes.data.list.forEach((item) => {
        const dateKey = item.dt_txt.split(" ")[0];
        if (!grouped[dateKey]) grouped[dateKey] = [];
        grouped[dateKey].push(item);
      });

      const dailyList = Object.entries(grouped)
        .slice(0, 5)
        .map(([date, items]) => {
          const temps = items.map((i) => i.main.temp);
          const middayItem = items.find((i) => i.dt_txt.includes("12:00:00")) || items[0];
          return {
            date,
            dt: middayItem.dt,
            min: Math.min(...temps),
            max: Math.max(...temps),
            weather: middayItem.weather[0],
          };
        });

      setDaily(dailyList);

      let fetchedAqi = null;
      try {
        const { lat: coordLat, lon: coordLon } = currentRes.data.coord;
        const aqiRes = await axios.get(PROXY_URL, { params: { type: "air_pollution", lat: coordLat, lon: coordLon } });
        fetchedAqi = aqiRes.data.list[0]?.main?.aqi ?? null;
        setAqi(fetchedAqi);
      } catch {
        setAqi(null);
      }

      const now = Date.now();
      saveWeatherCache({ current: currentRes.data, hourly: forecastRes.data.list.slice(0, 8), daily: dailyList, aqi: fetchedAqi });
      setIsOffline(false);
      setLastUpdated(now);
    } catch (err) {
      const isNetworkError = !err.response;

      if (isNetworkError) {
        const cached = loadWeatherCache();
        if (cached) {
          setCurrent(cached.current);
          setHourly(cached.hourly);
          setDaily(cached.daily);
          setAqi(cached.aqi);
          setIsOffline(true);
          setLastUpdated(cached.savedAt);
          setLoading(false);
          return;
        }
      }

      const looksLikeOwmResponse = err.response?.data?.cod !== undefined;

      if (err.response?.status === 401) {
        setError("API key is invalid or not active yet — new keys can take 10 min to 2 hours to activate.");
      } else if (err.response?.status === 404 && looksLikeOwmResponse) {
        setError("City not found. Please check the spelling and try again.");
      } else if (err.response?.status === 404 && !looksLikeOwmResponse) {
        setError(
          "Backend route not found (404) this usually means the /api/weather redirect isn't set up)."
        );
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError("Couldn't fetch weather right now. Check your internet connection and try again.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return { current, hourly, daily, aqi, loading, error, isOffline, lastUpdated, fetchWeather };
}
