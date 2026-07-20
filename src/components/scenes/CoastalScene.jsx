
export default function CoastalScene({ palette }) {
  const c = palette;
  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-[45%] sm:h-[40%]"
    >
      {/* Horizon line ke thoda upar */}
      <path d="M0,120 C300,90 900,150 1200,110 L1200,180 L0,180 Z" fill={c.back} opacity="0.5" />

      {/* Ocean */}
      <path d="M0,180 C200,165 400,195 600,180 C800,165 1000,195 1200,180 L1200,500 L0,500 Z" fill={c.mid} opacity="0.75" />
      <path d="M0,260 C220,245 420,275 640,260 C840,245 1020,270 1200,255 L1200,500 L0,500 Z" fill={c.front} opacity="0.9" />
      <path d="M0,340 C220,325 420,355 640,340 C840,325 1020,350 1200,335 L1200,500 L0,500 Z" fill={c.front} />

      {/*  wave-crest lines sunfeel */}
      <path d="M40,255 C180,245 320,262 460,252" stroke={c.snow} strokeWidth="2" fill="none" opacity="0.35" />
      <path d="M600,330 C740,320 880,338 1020,328" stroke={c.snow} strokeWidth="2" fill="none" opacity="0.35" />
    </svg>
  );
}
