
import { useState } from "react";

export default function SearchBar({ onSearchCity, onUseLocation, accent }) {
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); 
    if (input.trim()) {
      onSearchCity(input.trim()); 
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rise-in flex gap-2 sm:gap-3">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Drop your location, babe & find your sky's mood today"
        className="flex-1 min-w-0 rounded-2xl bg-white/30 backdrop-blur-md border border-white/40 px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base placeholder:opacity-60 outline-none focus:ring-2 focus:ring-white/70"
        style={{ color: accent }}
      />
      <button
        type="submit"
        className="rounded-2xl bg-white/40 backdrop-blur-md border border-white/40 px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm font-medium hover:bg-white/55 transition-colors"
        style={{ color: accent }}
      >
        Search
      </button>
      <button
        type="button"
        onClick={onUseLocation}
        title="Use my current location"
        className="rounded-2xl bg-white/40 backdrop-blur-md border border-white/40 px-3 py-2.5 sm:py-3 hover:bg-white/55 transition-colors"
        style={{ color: accent }}
      >
        📍
      </button>
    </form>
  );
}
