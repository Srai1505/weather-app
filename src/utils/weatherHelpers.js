
export function getWeatherCategory(main) {
  const key = (main || "").toLowerCase(); 

  if (key.includes("thunderstorm")) return "thunder";
  if (key.includes("drizzle") || key.includes("rain")) return "rainy";
  if (key.includes("snow")) return "snowy";
  if (key.includes("clear")) return "sunny";
  if (key.includes("cloud")) return "cloudy";

  const hazyKeywords = ["mist", "haze", "fog", "smoke", "dust", "sand", "ash", "squall", "tornado"];
  if (hazyKeywords.some((word) => key.includes(word))) return "hazy";

  return "cloudy";
}

export const weatherTheme = {
  sunny: {
    label: "Clear & Sunny",
    gradient: "from-[#7EC8F0] via-[#BFE3F5] to-[#FFE3B0]",
    accent: "#8A4A12",
    cardBg: "bg-white/45",
  },
  cloudy: {
    label: "Cloudy",
    gradient: "from-[#6E839A] via-[#9FB0BE] to-[#E3D4B8]",
    accent: "#22303F",
    cardBg: "bg-white/30",
  },
  rainy: {
    label: "Rainy",
    gradient: "from-[#2C3E52] via-[#4A5D6E] to-[#7A6E63]",
    accent: "#EAF1F8",
    cardBg: "bg-white/15",
  },
  thunder: {
    label: "Thunderstorm",
    gradient: "from-[#161B22] via-[#2A313B] to-[#454E59]",
    accent: "#FDE68A",
    cardBg: "bg-white/10",
  },
  snowy: {
    label: "Snowy",
    gradient: "from-[#A9BFD4] via-[#D3E0EC] to-[#F5F8FC]",
    accent: "#1E3A5F",
    cardBg: "bg-white/55",
  },
  hazy: {
    label: "Hazy",
    gradient: "from-[#9A9384] via-[#C2BBA9] to-[#E6E1D5]",
    accent: "#3D3A2E",
    cardBg: "bg-white/35",
  },
};

export function formatHour(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    hour12: true,
    timeZone: "UTC", 
  });
}

export function formatDay(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return date.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
}

export function formatClockTime(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
}

export function degToCompass(deg) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}

export function calcDewPoint(tempC, humidityPct) {
  const b = 17.625;
  const c = 243.04;
  const gamma = Math.log(humidityPct / 100) + (b * tempC) / (c + tempC);
  return Math.round((c * gamma) / (b - gamma));
}

export function aqiInfo(aqiNumber) {
  const map = {
    1: { label: "Good", color: "#4ADE80" },
    2: { label: "Fair", color: "#A3E635" },
    3: { label: "Moderate", color: "#FACC15" },
    4: { label: "Poor", color: "#FB923C" },
    5: { label: "Very Poor", color: "#F87171" },
  };
  return map[aqiNumber] || { label: "N/A", color: "#94A3B8" };
}

export function formatSavedTime(timestampMs) {
  if (!timestampMs) return "";
  const date = new Date(timestampMs);
  return date.toLocaleString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    day: "numeric",
    month: "short",
  });
}
export function buildWeatherSummary(data) {
  if (!data) return "";
  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const desc = data.weather[0].description;
  return `${data.name}${data.sys?.country ? `, ${data.sys.country}` : ""} — ${temp}°C, ${desc}. Feels like ${feelsLike}°C. Humidity ${data.main.humidity}%, Wind ${Math.round(
    data.wind.speed * 3.6
  )} km/h.`;
}
