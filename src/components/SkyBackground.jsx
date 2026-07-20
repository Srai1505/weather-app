import MountainScene from "./scenes/MountainScene";
import DesertScene from "./scenes/DesertScene";
import CoastalScene from "./scenes/CoastalScene";
import ForestScene from "./scenes/ForestScene";
import SkylineScene from "./scenes/SkylineScene";
import PlainsScene from "./scenes/PlainsScene";

const SCENE_PALETTES = {
  mountain: { back: "#93A3B5", mid: "#6B7D91", front: "#46586D", highlight: "#FFFFFF" },
  desert: { back: "#E8C58A", mid: "#DBA968", front: "#C4863F", highlight: "#FFF3D6" },
  coastal: { back: "#8FC7C9", mid: "#4FA8AC", front: "#2A7A80", highlight: "#EAFBFB" },
  forest: { back: "#7FAE7A", mid: "#4F8C55", front: "#2E5E38", highlight: "#D9F2D0" },
  skyline: { back: "#8B8FA8", mid: "#5E6180", front: "#383A56", highlight: "#FFE9A8" },
  plains: { back: "#B7CE8A", mid: "#93B85F", front: "#6B9440", highlight: "#F3EFA0" },
};

// Din ke liye weather-filters 
const DAY_FILTERS = {
  sunny: "brightness(1.1) saturate(1.2)",
  cloudy: "brightness(0.92) saturate(0.85)",
  rainy: "brightness(0.68) saturate(0.75) contrast(1.05)",
  thunder: "brightness(0.5) saturate(0.6) contrast(1.15)",
  snowy: "brightness(1.08) saturate(0.55) hue-rotate(5deg)",
  hazy: "brightness(0.88) saturate(0.45) contrast(0.92)",
};

// Raat ke liye alag filter
const NIGHT_FILTERS = {
  sunny: "brightness(0.45) saturate(0.7) hue-rotate(-8deg)",
  cloudy: "brightness(0.4) saturate(0.6) hue-rotate(-5deg)",
  rainy: "brightness(0.3) saturate(0.55) contrast(1.1) hue-rotate(-5deg)",
  thunder: "brightness(0.25) saturate(0.5) contrast(1.2)",
  snowy: "brightness(0.55) saturate(0.5) hue-rotate(-3deg)",
  hazy: "brightness(0.38) saturate(0.4) contrast(0.9)",
};

const SCENE_COMPONENTS = {
  mountain: MountainScene,
  desert: DesertScene,
  coastal: CoastalScene,
  forest: ForestScene,
  skyline: SkylineScene,
  plains: PlainsScene,
};


const NIGHT_SKY_GRADIENT = "from-[#0B1226] via-[#141B36] to-[#232B4D]";

export default function SkyBackground({ category, gradient, sceneType = "plains", isDay = true }) {
  const palette = SCENE_PALETTES[sceneType] || SCENE_PALETTES.plains;
  const filter = (isDay ? DAY_FILTERS : NIGHT_FILTERS)[category] || (isDay ? DAY_FILTERS.cloudy : NIGHT_FILTERS.cloudy);
  const SceneComponent = SCENE_COMPONENTS[sceneType] || PlainsScene;
  const skyGradient = isDay ? gradient : NIGHT_SKY_GRADIENT;

  return (
    <div className={`fixed inset-0 z-0 overflow-hidden bg-gradient-to-b ${skyGradient} transition-colors duration-1000`}>
      <div className="absolute inset-0" style={{ filter }}>
        <SceneComponent palette={{ back: palette.back, mid: palette.mid, front: palette.front, snow: palette.highlight }} />
      </div>

      {category === "sunny" && isDay && <SunScene />}
      {!isDay && (category === "sunny" || category === "cloudy") && <MoonScene />}
      {(category === "cloudy" || category === "hazy") && <CloudScene />}
      {category === "rainy" && <RainScene />}
      {category === "snowy" && <SnowScene />}
      {category === "thunder" && <ThunderScene />}
    </div>
  );
}

function SunScene() {
  return (
    <div className="absolute top-[14%] right-[12%] sm:right-[20%]">
      <svg width="150" height="150" viewBox="0 0 200 200" className="sun-rays opacity-70">
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="98" y="0" width="4" height="32" rx="2" fill="#FFD98E" transform={`rotate(${i * 30} 100 100)`} />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="sun-glow w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-yellow-200 to-orange-300 shadow-[0_0_80px_30px_rgba(255,200,120,0.55)]" />
      </div>
    </div>
  );
}

function MoonScene() {
  const stars = Array.from({ length: 30 });
  return (
    <>
      <div className="absolute top-[10%] right-[15%] sm:right-[22%]">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-slate-100 to-slate-300 shadow-[0_0_40px_15px_rgba(226,232,240,0.4)]" />
      </div>
      {stars.map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            top: `${Math.random() * 50}%`,
            left: `${Math.random() * 100}%`,
            width: 1 + Math.random() * 2,
            height: 1 + Math.random() * 2,
            opacity: 0.4 + Math.random() * 0.5,
          }}
        />
      ))}
    </>
  );
}

function CloudScene() {
  return (
    <>
      <CloudShape className="cloud-float-1 top-[12%] left-[6%] w-36 sm:w-44 opacity-85" />
      <CloudShape className="cloud-float-2 top-[22%] right-[8%] w-44 sm:w-56 opacity-75" />
      <CloudShape className="cloud-float-3 top-[6%] left-[38%] w-28 sm:w-36 opacity-65" />
    </>
  );
}

function CloudShape({ className }) {
  return (
    <svg viewBox="0 0 200 100" className={`absolute ${className}`} fill="white">
      <ellipse cx="60" cy="60" rx="45" ry="28" />
      <ellipse cx="100" cy="45" rx="40" ry="32" />
      <ellipse cx="140" cy="60" rx="42" ry="26" />
      <rect x="45" y="55" width="110" height="30" rx="15" />
    </svg>
  );
}

function RainScene() {
  const drops = Array.from({ length: 40 });
  return (
    <>
      <CloudShape className="cloud-float-1 top-[6%] left-[8%] w-40 opacity-55" />
      <CloudShape className="cloud-float-2 top-[10%] right-[10%] w-36 opacity-45" />
      {drops.map((_, i) => {
        const left = Math.random() * 100;
        const duration = 0.6 + Math.random() * 0.6;
        const delay = Math.random() * 3;
        return (
          <span
            key={i}
            className="rain-drop absolute top-0 w-[2px] h-8 bg-gradient-to-b from-transparent via-sky-200/70 to-sky-100/10 rounded-full"
            style={{ left: `${left}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
          />
        );
      })}
    </>
  );
}

function SnowScene() {
  const flakes = Array.from({ length: 35 });
  return (
    <>
      {flakes.map((_, i) => {
        const left = Math.random() * 100;
        const size = 4 + Math.random() * 6;
        const duration = 6 + Math.random() * 6;
        const delay = Math.random() * 5;
        return (
          <span
            key={i}
            className="snow-flake absolute top-0 rounded-full bg-white/90"
            style={{ left: `${left}%`, width: size, height: size, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
          />
        );
      })}
    </>
  );
}

function ThunderScene() {
  return (
    <>
      <RainScene />
      <div className="lightning-flash absolute inset-0 bg-white" />
    </>
  );
}
