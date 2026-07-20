
export function getWeatherIcon(main, color = "#334155") {
  const key = (main || "").toLowerCase();

  if (key.includes("clear"))
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="5" fill={color} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="12"
            y1="1"
            x2="12"
            y2="4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            transform={`rotate(${i * 45} 12 12)`}
          />
        ))}
      </svg>
    );

  if (key.includes("cloud"))
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M6 18a4 4 0 0 1-.6-7.96A5 5 0 0 1 15 8a3.5 3.5 0 0 1 1 6.9V15h1a2.5 2.5 0 0 1 0 5H6Z"
          fill={color}
          opacity="0.85"
        />
      </svg>
    );

  if (key.includes("rain") || key.includes("drizzle"))
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M6 14a4 4 0 0 1-.6-7.96A5 5 0 0 1 15 4a3.5 3.5 0 0 1 1 6.9V11H6Z" fill={color} opacity="0.85" />
        <line x1="8" y1="16" x2="7" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="16" x2="11" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="16" x2="15" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );

  if (key.includes("snow"))
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M6 12a4 4 0 0 1-.6-7.96A5 5 0 0 1 15 2a3.5 3.5 0 0 1 1 6.9V9H6Z" fill={color} opacity="0.85" />
        <circle cx="8" cy="18" r="1.3" fill={color} />
        <circle cx="12" cy="20" r="1.3" fill={color} />
        <circle cx="16" cy="18" r="1.3" fill={color} />
      </svg>
    );

  if (key.includes("thunderstorm"))
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M6 12a4 4 0 0 1-.6-7.96A5 5 0 0 1 15 2a3.5 3.5 0 0 1 1 6.9V9H6Z" fill={color} opacity="0.85" />
        <path d="M13 12l-3 5h2.5l-1.5 5 4-6h-2.5l1.5-4Z" fill={color} />
      </svg>
    );

  return (
    <svg viewBox="0 0 24 24" fill="none">
      <line x1="4" y1="9" x2="20" y2="9" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line x1="4" y1="13" x2="20" y2="13" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <line x1="4" y1="17" x2="20" y2="17" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}
