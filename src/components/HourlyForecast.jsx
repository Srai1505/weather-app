
import { formatHour } from "../utils/weatherHelpers";
import { getWeatherIcon } from "./WeatherIcon";

export default function HourlyForecast({ hourly, timezoneOffset, theme }) {
  if (!hourly?.length) return null;

  return (
    <div
      className={`rise-in rounded-3xl ${theme.cardBg} backdrop-blur-xl border border-white/30 shadow-xl p-4 sm:p-6`}
      style={{ animationDelay: "0.1s" }} 
    >
      <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wide opacity-70 mb-3 sm:mb-4" style={{ color: theme.accent }}>
        Next 24 Hours
      </h2>

      <div className="flex gap-3 sm:gap-4 overflow-x-auto thin-scroll pb-2">
        {hourly.map((item) => (
          <div key={item.dt} className="flex flex-col items-center gap-1.5 sm:gap-2 min-w-[56px] sm:min-w-[64px]">
            <span className="text-[11px] sm:text-xs opacity-70" style={{ color: theme.accent }}>
              {formatHour(item.dt, timezoneOffset)}
            </span>
            <div className="w-6 h-6 sm:w-8 sm:h-8">{getWeatherIcon(item.weather[0].main, theme.accent)}</div>
            <span className="text-sm font-semibold" style={{ color: theme.accent }}>
              {Math.round(item.main.temp)}°
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
