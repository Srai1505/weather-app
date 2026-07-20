
import { formatClockTime, degToCompass, calcDewPoint, aqiInfo } from "../utils/weatherHelpers";

export default function ExtraDetails({ data, aqi, timezoneOffset, theme }) {
  if (!data) return null;

  const dewPoint = calcDewPoint(data.main.temp, data.main.humidity);
  const aq = aqiInfo(aqi);

  const details = [
    { label: "Pressure", value: `${data.main.pressure} hPa` },
    { label: "Visibility", value: `${(data.visibility / 1000).toFixed(1)} km` },
    { label: "Cloud Cover", value: `${data.clouds.all}%` },
    { label: "Wind Direction", value: `${degToCompass(data.wind.deg)} (${data.wind.deg}°)` },
    { label: "Sunrise", value: formatClockTime(data.sys.sunrise, timezoneOffset) },
    { label: "Sunset", value: formatClockTime(data.sys.sunset, timezoneOffset) },
    { label: "Dew Point", value: `${dewPoint}°` },
  ];

  return (
    <div
      className={`rise-in rounded-3xl ${theme.cardBg} backdrop-blur-xl border border-white/30 shadow-xl p-4 sm:p-6`}
      style={{ animationDelay: "0.3s" }}
    >
      <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wide opacity-70 mb-3 sm:mb-4" style={{ color: theme.accent }}>
        Details
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {details.map((d) => (
          <div key={d.label} className="rounded-2xl bg-white/25 backdrop-blur-sm px-2.5 sm:px-3 py-2 sm:py-2.5 text-center border border-white/20">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wide opacity-70" style={{ color: theme.accent }}>
              {d.label}
            </p>
            <p className="text-sm sm:text-base font-semibold" style={{ color: theme.accent }}>
              {d.value}
            </p>
          </div>
        ))}

        {/* AQI pill  */}
        {aqi != null && (
          <div className="rounded-2xl bg-white/25 backdrop-blur-sm px-2.5 sm:px-3 py-2 sm:py-2.5 text-center border border-white/20">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-wide opacity-70" style={{ color: theme.accent }}>
              Air Quality
            </p>
            <p className="text-sm sm:text-base font-semibold flex items-center justify-center gap-1.5" style={{ color: theme.accent }}>
              <span className="inline-block w-2 h-2 rounded-full" style={{ background: aq.color }} />
              {aq.label}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
