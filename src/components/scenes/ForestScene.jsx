
function PineTree({ x, y, scale, fill, opacity }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <polygon points="0,0 -18,35 18,35" fill={fill} />
      <polygon points="0,18 -22,55 22,55" fill={fill} />
      <polygon points="0,38 -26,80 26,80" fill={fill} />
      <rect x="-4" y="78" width="8" height="14" fill={fill} />
    </g>
  );
}

export default function ForestScene({ palette }) {
  const c = palette;

  const backTrees = [40, 160, 300, 430, 560, 700, 830, 970, 1100];
  const midTrees = [10, 130, 260, 390, 520, 660, 800, 940, 1080, 1180];
  const frontTrees = [70, 220, 380, 540, 700, 860, 1020, 1160];

  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-[52%] sm:h-[48%]"
    >
      {/* Back layer*/}
      {backTrees.map((x, i) => (
        <PineTree key={`back-${i}`} x={x} y={280} scale={0.9} fill={c.back} opacity={0.55} />
      ))}
      {/* Mid layer */}
      {midTrees.map((x, i) => (
        <PineTree key={`mid-${i}`} x={x} y={320} scale={1.15} fill={c.mid} opacity={0.8} />
      ))}
      {/* Front layer*/}
      {frontTrees.map((x, i) => (
        <PineTree key={`front-${i}`} x={x} y={370} scale={1.5} fill={c.front} opacity={1} />
      ))}
      {/*ground*/}
      <rect x="0" y="460" width="1200" height="40" fill={c.front} />
    </svg>
  );
}
