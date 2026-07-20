import { useEffect, useState } from "react";
import { useWeather } from "./hooks/useWeather";
import { getWeatherCategory, weatherTheme, buildWeatherSummary, formatSavedTime } from "./utils/weatherHelpers";
import { getCityScene } from "./utils/citySceneType";
import { isDayTime } from "./utils/dayNight";
import { getRecentSearches, addRecentSearch } from "./utils/recentSearches";
import SkyBackground from "./components/SkyBackground";
import SearchBar from "./components/SearchBar";
import RecentSearches from "./components/RecentSearches";
import CalendarStrip from "./components/calendar/CalendarStrip";
import Toolbar from "./components/Toolbar";
import LoadingSkeleton from "./components/LoadingSkeleton";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import ExtraDetails from "./components/ExtraDetails";
import WeatherCharts from "./components/WeatherCharts";
import SocialLinks from "./components/SocialLinks";

export default function App() {
  const { current, hourly, daily, aqi, loading, error, isOffline, lastUpdated, fetchWeather } = useWeather();
  const [lastQuery, setLastQuery] = useState(null);
  const [recent, setRecent] = useState(() => getRecentSearches());

  useEffect(() => {
    handleUseLocation();
  }, []);

  useEffect(() => {
    function handleOnline() {
      if (lastQuery) fetchWeather(lastQuery);
    }
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, [lastQuery, fetchWeather]);

  function handleUseLocation() {
    if (!navigator.geolocation) {
      setLastQuery({ city: "Lucknow" });
      fetchWeather({ city: "Lucknow" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const query = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setLastQuery(query);
        fetchWeather(query);
      },
      () => {
        setLastQuery({ city: "Lucknow" });
        fetchWeather({ city: "Lucknow" });
      }
    );
  }

  function handleSearchCity(city) {
    setLastQuery({ city });
    fetchWeather({ city });
    setRecent(addRecentSearch(city));
  }

  function handleRefresh() {
    if (lastQuery) fetchWeather(lastQuery);
  }

  const category = current ? getWeatherCategory(current.weather[0].main) : "cloudy";
  const theme = weatherTheme[category];
  const timezoneOffset = current?.timezone || 0;
  const sceneType = current ? getCityScene(current.name) : "plains";
  const isDay = current ? isDayTime(current) : true;

  return (
    <div className="relative min-h-screen w-full">
      <SkyBackground category={category} gradient={theme.gradient} sceneType={sceneType} isDay={isDay} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-14 flex flex-col gap-4 sm:gap-5 min-h-screen">
        <SearchBar onSearchCity={handleSearchCity} onUseLocation={handleUseLocation} accent={theme.accent} />
        <RecentSearches cities={recent} onSelectCity={handleSearchCity} accent={theme.accent} />

       

        {loading && <LoadingSkeleton />}

        {isOffline && !loading && (
          <div className="rise-in rounded-2xl bg-amber-100/90 border border-amber-300 text-amber-900 text-xs sm:text-sm px-4 py-3">
            📡 You're offline — showing saved data from {formatSavedTime(lastUpdated)}.
          </div>
        )}

        {error && !loading && (
          <div className="rise-in rounded-2xl bg-red-100/90 border border-red-300 text-red-800 text-xs sm:text-sm px-4 py-3">
            {error}
          </div>
        )}

        {!loading && !error && current && (
          <>
            <Toolbar onRefresh={handleRefresh} summaryText={buildWeatherSummary(current)} accent={theme.accent} />
            <CurrentWeather data={current} theme={theme} />
            <CalendarStrip />

            <HourlyForecast hourly={hourly} timezoneOffset={timezoneOffset} theme={theme} />
            <DailyForecast daily={daily} timezoneOffset={timezoneOffset} theme={theme} />
            <ExtraDetails data={current} aqi={aqi} timezoneOffset={timezoneOffset} theme={theme} />
            <WeatherCharts hourly={hourly} timezoneOffset={timezoneOffset} theme={theme} />
          </>
        )}

        <div className="mt-auto pt-6 text-center">
          <p className="text-[11px] sm:text-xs opacity-70" style={{ color: theme.accent }}>
            Sky Diary · Weather data by OpenWeatherMap
          </p>
          <p className="text-[11px] sm:text-xs opacity-70 mt-1" style={{ color: theme.accent }}>
            Made with 🤍 by Shambhavi Rai
          </p>
          <SocialLinks accent={theme.accent} />
        </div>
      </div>
    </div>
  );
}
