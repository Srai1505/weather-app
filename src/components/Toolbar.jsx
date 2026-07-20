
import { useState } from "react";

export default function Toolbar({ onRefresh, summaryText, accent }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Sky Diary Weather", text: summaryText });
      } catch {
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); 
    } catch {
    }
  }

  return (
    <div className="rise-in flex items-center justify-end gap-2 -mb-1">
      {copied && (
        <span className="text-[11px] sm:text-xs opacity-70" style={{ color: accent }}>
          Copied!
        </span>
      )}
      <button
        onClick={onRefresh}
        title="Refresh"
        className="rounded-full bg-white/25 backdrop-blur-sm border border-white/30 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center hover:bg-white/40 transition-colors"
        style={{ color: accent }}
      >
        🔄
      </button>
      <button
        onClick={handleShare}
        title="Share weather"
        className="rounded-full bg-white/25 backdrop-blur-sm border border-white/30 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center hover:bg-white/40 transition-colors"
        style={{ color: accent }}
      >
        📤
      </button>
    </div>
  );
}
