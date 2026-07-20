export default function PlainsScene({ palette }) {
  const c = palette;
  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-[42%] sm:h-[38%]"
    >
      <path d="M0,220 C300,200 900,235 1200,210 L1200,500 L0,500 Z" fill={c.back} opacity="0.5" />

      <path d="M0,280 C250,260 550,295 800,270 C950,258 1080,278 1200,265 L1200,500 L0,500 Z" fill={c.mid} opacity="0.8" />
      <line x1="60" y1="280" x2="60" y2="255" stroke={c.mid} strokeWidth="3" opacity="0.7" />
      <line x1="220" y1="272" x2="220" y2="245" stroke={c.mid} strokeWidth="3" opacity="0.7" />
      <line x1="960" y1="262" x2="960" y2="235" stroke={c.mid} strokeWidth="3" opacity="0.7" />

      <path d="M0,330 C260,305 520,340 780,315 C960,300 1080,325 1200,310 L1200,500 L0,500 Z" fill={c.front} />

      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={i}
          x1={i * 220}
          y1="500"
          x2={i * 220 + 500}
          y2="335"
          stroke={c.snow}
          strokeWidth="2"
          opacity="0.18"
        />
      ))}

      <g transform="translate(1040, 300)">
        <polygon points="0,40 40,40 40,20 20,5 0,20" fill={c.snow} opacity="0.9" />
      </g>
    </svg>
  );
}
