
import { useState } from "react";
import { getCachedDayPanchang } from "../../utils/panchangHelpers";
import CalendarModal from "./CalendarModal";

function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

export default function CalendarStrip() {
  const [modalOpen, setModalOpen] = useState(false);

  const today = new Date();
  const yesterday = addDays(today, -1);
  const tomorrow = addDays(today, 1);

  const days = [
    { date: yesterday, opacity: "opacity-55", scale: "scale-95", label: "Yesterday" },
    { date: today, opacity: "opacity-100", scale: "scale-100", label: "Today" },
    { date: tomorrow, opacity: "opacity-75", scale: "scale-95", label: "Tomorrow" },
  ];

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        className="rise-in flex gap-2 sm:gap-3 rounded-3xl bg-white/25 backdrop-blur-xl border border-white/30 shadow-xl p-3 sm:p-4 w-full text-left hover:bg-white/35 transition-colors"
      >
        {days.map(({ date, opacity, scale, label }) => {
          const p = getCachedDayPanchang(date);
          const isToday = label === "Today";
          return (
            <div
              key={label}
              className={`flex-1 ${opacity} ${scale} transition-all rounded-2xl ${isToday ? "bg-white/40" : "bg-white/10"} px-2 sm:px-3 py-2 sm:py-3 text-center`}
            >
              <p className="text-[10px] sm:text-xs uppercase tracking-wide text-slate-700/80">{label}</p>
              <p className="font-display text-xl sm:text-2xl font-semibold text-slate-800">
                {date.toLocaleDateString("en-IN", { day: "numeric" })}
              </p>
              <p className="text-[10px] sm:text-xs text-slate-700/80">
                {date.toLocaleDateString("en-IN", { month: "short" })}
              </p>
              <p className="text-[10px] sm:text-xs mt-1 text-orange-800/90 font-medium truncate">
                {p.tithiName}
              </p>
              <p className="text-[10px] sm:text-xs text-slate-600/80 truncate">
                {p.paksha} · VS {p.samvatYear}
              </p>
              {p.isPradosh && (
                <p className="text-[9px] sm:text-[10px] mt-0.5 text-red-700/90 font-medium">Pradosh</p>
              )}
            </div>
          );
        })}
      </button>

      {modalOpen && <CalendarModal onClose={() => setModalOpen(false)} />}
    </>
  );
}
