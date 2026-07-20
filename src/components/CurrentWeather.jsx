
export default function CurrentWeather({ data, theme }) {
  if (!data) return null;

  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const min = Math.round(data.main.temp_min);
  const max = Math.round(data.main.temp_max);

  return (
    <div className={`rise-in rounded-3xl ${theme.cardBg} backdrop-blur-xl border border-white/30 shadow-xl p-5 sm:p-8`}>
      {/* City name */}
      <div>
        <h1 className="text-xl sm:text-3xl font-display font-semibold" style={{ color: theme.accent }}>
          {data.name}
          {data.sys?.country ? `, ${data.sys.country}` : ""}
        </h1>
        <p className="text-xs sm:text-base mt-1 opacity-80" style={{ color: theme.accent }}>
          {theme.label} · {data.weather[0].description}
        </p>
      </div>


      <div className="mt-4 sm:mt-6 flex items-end gap-2 sm:gap-3 flex-wrap">
        <span className="font-display text-6xl sm:text-8xl font-light leading-none" style={{ color: theme.accent }}>
          {temp}°
        </span>
        <span className="text-sm sm:text-lg mb-1 sm:mb-2 opacity-70" style={{ color: theme.accent }}>
          Feels like {feelsLike}°
        </span>
      </div>

      {/* 4 stat pills  */}
      <div className="mt-5 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        <StatPill label="Min" value={`${min}°`} accent={theme.accent} />
        <StatPill label="Max" value={`${max}°`} accent={theme.accent} />
        <StatPill label="Humidity" value={`${data.main.humidity}%`} accent={theme.accent} />
        <StatPill label="Wind" value={`${Math.round(data.wind.speed * 3.6)} km/h`} accent={theme.accent} />
      </div>
    </div>
  );
}

function StatPill({ label, value, accent }) {
  return (
    <div className="rounded-2xl bg-white/25 backdrop-blur-sm px-2.5 sm:px-3 py-2 sm:py-2.5 text-center border border-white/20">
      <p className="text-[10px] sm:text-[11px] uppercase tracking-wide opacity-70" style={{ color: accent }}>
        {label}
      </p>
      <p className="text-sm sm:text-base font-semibold" style={{ color: accent }}>
        {value}
      </p>
    </div>
  );
}
