
import { formatDay } from "../utils/weatherHelpers";
import { getWeatherIcon } from "./WeatherIcon";

export default function DailyForecast({ daily, timezoneOffset, theme }) {
  if (!daily?.length) return null;

  const overallMax = Math.max(...daily.map((d) => d.max));
  const overallMin = Math.min(...daily.map((d) => d.min));
  const range = overallMax - overallMin || 1; 

  return (
    <div
      className={`rise-in rounded-3xl ${theme.cardBg} backdrop-blur-xl border border-white/30 shadow-xl p-4 sm:p-6`}
      style={{ animationDelay: "0.2s" }}
    >
      <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wide opacity-70 mb-3 sm:mb-4" style={{ color: theme.accent }}>
        5-Day Forecast
      </h2>

      <div className="flex flex-col gap-2.5 sm:gap-3">
        {daily.map((day, idx) => {
          const leftPct = ((day.min - overallMin) / range) * 100;
          const widthPct = ((day.max - day.min) / range) * 100;

          return (
            <div key={day.date} className="flex items-center gap-2 sm:gap-4">
              
              <span className="w-9 sm:w-10 text-xs sm:text-sm font-medium" style={{ color: theme.accent }}>
                {idx === 0 ? "Today" : formatDay(day.dt, timezoneOffset)}
              </span>

              <div className="w-6 h-6 sm:w-7 sm:h-7 shrink-0">{getWeatherIcon(day.weather.main, theme.accent)}</div>

              <span className="w-8 sm:w-10 text-xs sm:text-sm text-right opacity-70" style={{ color: theme.accent }}>
                {Math.round(day.min)}°
              </span>

              <div className="flex-1 h-1.5 rounded-full bg-white/30 relative overflow-hidden">
                <div
                  className="absolute h-full rounded-full"
                  style={{
                    left: `${leftPct}%`,
                    width: `${Math.max(widthPct, 8)}%`, 
                    background: theme.accent,
                    opacity: 0.6,
                  }}
                />
              </div>

              <span className="w-8 sm:w-10 text-xs sm:text-sm font-semibold" style={{ color: theme.accent }}>
                {Math.round(day.max)}°
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
