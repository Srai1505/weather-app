
import { useState, useMemo } from "react";
import { getCachedDayPanchang } from "../../utils/panchangHelpers";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const startWeekday = firstDay.getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startWeekday; i++) {
    const d = new Date(year, month, 1 - (startWeekday - i));
    cells.push({ date: d, inCurrentMonth: false });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ date: new Date(year, month, day), inCurrentMonth: true });
  }
  while (cells.length % 7 !== 0) {
    const lastDate = cells[cells.length - 1].date;
    const d = new Date(lastDate);
    d.setDate(d.getDate() + 1);
    cells.push({ date: d, inCurrentMonth: false });
  }
  return cells;
}

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export default function CalendarModal({ onClose }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth()); // 0-indexed
  const [selectedDate, setSelectedDate] = useState(today);

  const cells = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const selectedPanchang = useMemo(() => getCachedDayPanchang(selectedDate), [selectedDate]);

  function goToPrevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goToNextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      {/* stoppropagation */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-b from-orange-50 to-amber-50 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6"
      >
        {/* Header*/}
        <div className="flex items-center justify-between mb-4">
          <button onClick={goToPrevMonth} className="w-8 h-8 rounded-full hover:bg-orange-200/60 flex items-center justify-center text-orange-900">
            ←
          </button>
          <h2 className="font-display text-lg sm:text-xl font-semibold text-orange-900">{monthLabel}</h2>
          <div className="flex items-center gap-1">
            <button onClick={goToNextMonth} className="w-8 h-8 rounded-full hover:bg-orange-200/60 flex items-center justify-center text-orange-900">
              →
            </button>
            <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-orange-200/60 flex items-center justify-center text-orange-900 ml-1">
              ✕
            </button>
          </div>
        </div>

        {/* Weekday header row */}
        <div className="grid grid-cols-7 mb-1">
          {WEEKDAY_LABELS.map((w) => (
            <div key={w} className="text-center text-[10px] sm:text-xs font-medium text-orange-700/70 py-1">
              {w}
            </div>
          ))}
        </div>

        {/* Date grid */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map(({ date, inCurrentMonth }) => {
            const p = getCachedDayPanchang(date);
            const isToday = isSameDay(date, today);
            const isSelected = isSameDay(date, selectedDate);
            return (
              <button
                key={date.toISOString()}
                onClick={() => setSelectedDate(date)}
                className={`rounded-xl flex flex-col items-center justify-center relative py-1.5 px-0.5 min-h-[56px] sm:min-h-[64px]
                  ${isSelected ? "bg-orange-500 text-white" : isToday ? "bg-orange-200 text-orange-900" : "hover:bg-orange-100 text-orange-900"}
                  ${!inCurrentMonth ? "opacity-35" : ""}`}
              >
                <span className="text-xs sm:text-sm font-semibold">{date.getDate()}</span>
                <span className="text-[8px] sm:text-[9px] leading-tight text-center px-0.5 truncate w-full">
                  {p.tithiName}
                </span>
                {p.isPradosh && (
                  <span className={`text-[7px] sm:text-[8px] font-medium ${isSelected ? "text-white" : "text-red-700"}`}>
                    Pradosh
                  </span>
                )}
                {p.festivals.length > 0 && (
                  <span className={`w-1 h-1 rounded-full mt-0.5 ${isSelected ? "bg-white" : "bg-red-500"}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected date ka poora detail panel */}
        <div className="mt-5 rounded-2xl bg-white/60 border border-orange-200 p-4">
          <p className="font-display text-base sm:text-lg font-semibold text-orange-900">
            {selectedDate.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
          <p className="text-sm text-orange-800 mt-1">
            Vikram Samvat {selectedPanchang.samvatYear} · {selectedPanchang.masaName} Masa
          </p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 mt-2 text-sm text-orange-800">
            <p>Paksha: <span className="font-medium">{selectedPanchang.paksha}</span></p>
            <p>Tithi: <span className="font-medium">{selectedPanchang.tithiName}</span></p>
            <p>Nakshatra: <span className="font-medium">{selectedPanchang.nakshatraName}</span></p>
            <p>Ritu: <span className="font-medium">{selectedPanchang.ritu}</span></p>
          </div>

          {(selectedPanchang.isPradosh || selectedPanchang.isEkadashi || selectedPanchang.isPurnimaOrAmavasya) && (
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedPanchang.isPradosh && (
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-red-100 text-red-700">🔱 Pradosh Vrat</span>
              )}
              {selectedPanchang.isEkadashi && (
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-purple-100 text-purple-700">🪔 Ekadashi Vrat</span>
              )}
              {selectedPanchang.isPurnimaOrAmavasya && (
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-indigo-100 text-indigo-700">
                  {selectedPanchang.tithiName === "Purnima" ? "🌕 Purnima" : "🌑 Amavasya"}
                </span>
              )}
            </div>
          )}

          {selectedPanchang.festivals.length > 0 && (
            <div className="mt-3">
              <p className="text-xs uppercase tracking-wide text-orange-700/70">Festivals</p>
              <p className="text-sm font-medium text-orange-900">{selectedPanchang.festivals.join(", ")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
