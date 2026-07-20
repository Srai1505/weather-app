
function Building({ x, width, height, fill, opacity, showWindows }) {
  const baseY = 500 - height;
  const windows = [];
  if (showWindows) {
    const cols = Math.max(2, Math.floor(width / 14));
    const rows = Math.max(3, Math.floor(height / 22));
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        if (Math.random() > 0.45) {
          windows.push(
            <rect
              key={`${r}-${col}`}
              x={x + 6 + col * 14}
              y={baseY + 12 + r * 22}
              width="5"
              height="8"
              fill="#FFE9A8"
              opacity="0.8"
            />
          );
        }
      }
    }
  }
  return (
    <g opacity={opacity}>
      <rect x={x} y={baseY} width={width} height={height} fill={fill} />
      {windows}
    </g>
  );
}

export default function SkylineScene({ palette }) {
  const c = palette;

  const backBuildings = [
    [0, 70, 180], [80, 55, 140], [145, 90, 220], [245, 60, 160],
    [315, 75, 200], [400, 65, 150], [475, 100, 240], [585, 70, 170],
    [665, 85, 210], [760, 60, 150], [830, 95, 230], [935, 70, 180],
    [1015, 80, 200], [1105, 95, 230],
  ];
  const frontBuildings = [
    [20, 90, 260], [130, 60, 190], [210, 110, 320], [340, 75, 240],
    [430, 95, 290], [545, 65, 210], [625, 120, 340], [765, 80, 250],
    [860, 100, 300], [980, 70, 220], [1065, 110, 310],
  ];

  return (
    <svg
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-[58%] sm:h-[52%]"
    >
      {backBuildings.map(([x, w, h], i) => (
        <Building key={`back-${i}`} x={x} width={w} height={h} fill={c.back} opacity={0.55} showWindows={false} />
      ))}
      {frontBuildings.map(([x, w, h], i) => (
        <Building key={`front-${i}`} x={x} width={w} height={h} fill={c.front} opacity={1} showWindows={true} />
      ))}
    </svg>
  );
}
