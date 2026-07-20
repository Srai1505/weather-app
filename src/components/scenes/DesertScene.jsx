
export default function DesertScene({ palette }) {
  const c = palette;
  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-[50%] sm:h-[45%]"
    >
      {/* Back dune — sabse door, sabse flat curve */}
      <path
        d="M0,350 C200,280 400,320 600,270 C800,220 1000,290 1200,260 L1200,500 L0,500 Z"
        fill={c.back}
        opacity="0.55"
      />
      {/* Mid dune */}
      <path
        d="M0,400 C250,330 450,390 650,340 C850,290 1000,360 1200,330 L1200,500 L0,500 Z"
        fill={c.mid}
        opacity="0.8"
      />
      {/* Front dune — sabse paas, sabse solid, thodi zyada texture-lines */}
      <path
        d="M0,450 C220,380 420,440 620,400 C820,360 1000,420 1200,390 L1200,500 L0,500 Z"
        fill={c.front}
      />
      {/* Dune ki ridge-lines — halke curve strokes jo texture ka feel dete hain */}
      <path
        d="M50,435 C220,400 380,430 550,405"
        stroke={c.snow}
        strokeWidth="2"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M650,415 C820,385 980,420 1150,400"
        stroke={c.snow}
        strokeWidth="2"
        fill="none"
        opacity="0.25"
      />
    </svg>
  );
}
