
export default function RecentSearches({ cities, onSelectCity, accent }) {
  if (!cities?.length) return null; 
  return (
    <div className="rise-in flex flex-wrap gap-2 -mt-1">
      <span className="text-[11px] sm:text-xs opacity-60 self-center" style={{ color: accent }}>
        Recent:
      </span>
      {cities.map((city) => (
        <button
          key={city}
          onClick={() => onSelectCity(city)}
          className="text-[11px] sm:text-xs rounded-full bg-white/25 backdrop-blur-sm border border-white/30 px-3 py-1 hover:bg-white/40 transition-colors"
          style={{ color: accent }}
        >
          {city}
        </button>
      ))}
    </div>
  );
}
