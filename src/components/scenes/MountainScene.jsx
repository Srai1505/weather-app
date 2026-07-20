
export default function MountainScene({ palette }) {
  const c = palette;
  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-[55%] sm:h-[50%]"
    >
      <path
        d="M0,320 L100,220 L200,300 L320,150 L420,260 L560,120 L680,270 L800,180 L920,290 L1050,200 L1200,300 L1200,500 L0,500 Z"
        fill={c.back}
        opacity="0.55"
      />
      <path d="M320,150 L360,190 L280,190 Z" fill={c.snow} opacity="0.7" />
      <path d="M560,120 L600,165 L520,165 Z" fill={c.snow} opacity="0.7" />

      <path
        d="M0,380 L150,260 L280,350 L400,220 L520,340 L650,200 L780,330 L900,240 L1050,350 L1200,270 L1200,500 L0,500 Z"
        fill={c.mid}
        opacity="0.8"
      />
      <path d="M400,220 L445,265 L355,265 Z" fill={c.snow} opacity="0.85" />
      <path d="M650,200 L695,250 L605,250 Z" fill={c.snow} opacity="0.85" />

      <path
        d="M0,430 L120,340 L260,410 L380,300 L500,400 L640,290 L760,400 L880,320 L1020,420 L1200,340 L1200,500 L0,500 Z"
        fill={c.front}
      />
      <path d="M380,300 L420,340 L340,340 Z" fill={c.snow} opacity="0.95" />
      <path d="M640,290 L682,335 L598,335 Z" fill={c.snow} opacity="0.95" />
    </svg>
  );
}
