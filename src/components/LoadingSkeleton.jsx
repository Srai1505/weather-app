
export default function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-4 sm:gap-5 animate-pulse">
      {/* Current weather card ka ghost */}
      <div className="rounded-3xl bg-white/20 border border-white/25 p-5 sm:p-8 h-56 sm:h-64" />
      {/* Hourly strip ka ghost */}
      <div className="rounded-3xl bg-white/20 border border-white/25 p-5 sm:p-6 h-28 sm:h-32" />
      {/* Daily forecast ka ghost */}
      <div className="rounded-3xl bg-white/20 border border-white/25 p-5 sm:p-6 h-48 sm:h-52" />
    </div>
  );
}
