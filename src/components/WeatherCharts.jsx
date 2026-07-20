
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { formatHour } from "../utils/weatherHelpers";

export default function WeatherCharts({ hourly, timezoneOffset, theme }) {
  if (!hourly?.length) return null;

  const chartData = hourly.map((item) => ({
    time: formatHour(item.dt, timezoneOffset),
    temp: Math.round(item.main.temp),
    rainChance: Math.round((item.pop || 0) * 100), 
  }));

  return (
    <div
      className={`rise-in rounded-3xl ${theme.cardBg} backdrop-blur-xl border border-white/30 shadow-xl p-4 sm:p-6`}
      style={{ animationDelay: "0.4s" }}
    >
      <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wide opacity-70 mb-1" style={{ color: theme.accent }}>
        Temperature Trend
      </h2>
      <div className="h-40 sm:h-48 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme.accent} opacity={0.15} />
            <XAxis dataKey="time" tick={{ fill: theme.accent, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: theme.accent, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={32}
              tickFormatter={(v) => `${v}°`}
            />
            <Tooltip
              contentStyle={{ background: "rgba(255,255,255,0.9)", border: "none", borderRadius: 12, fontSize: 12 }}
              formatter={(value) => [`${value}°`, "Temp"]}
            />
            <Line type="monotone" dataKey="temp" stroke={theme.accent} strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wide opacity-70 mt-4 mb-1" style={{ color: theme.accent }}>
        Chance of Rain
      </h2>
      <div className="h-32 sm:h-36 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <XAxis dataKey="time" tick={{ fill: theme.accent, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: theme.accent, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={32}
              tickFormatter={(v) => `${v}%`}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{ background: "rgba(255,255,255,0.9)", border: "none", borderRadius: 12, fontSize: 12 }}
              formatter={(value) => [`${value}%`, "Rain chance"]}
            />
            <Bar dataKey="rainChance" fill={theme.accent} opacity={0.65} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
