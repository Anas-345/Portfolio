export default function BackgroundFX() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -top-32 -left-32 size-125 rounded-full bg-rose-900/25 blur-[140px] animate-aurora-1" />

      <div
        className="absolute top-1/4 -right-40 size-137.5 rounded-full bg-amber-700/20 blur-[150px] animate-aurora-2"
        style={{ animationDelay: "-6s" }}
      />

      <div
        className="absolute top-1/2 left-1/4 size-112.5 rounded-full bg-rose-950/40 blur-[130px] animate-pulse-glow"
        style={{ animationDelay: "-3s" }}
      />

      <div
        className="absolute -bottom-40 right-1/4 size-125 rounded-full bg-rose-800/20 blur-[140px] animate-aurora-1"
        style={{ animationDelay: "-9s" }}
      />

      <div className="absolute inset-0 bg-grid-pattern opacity-50 bg-radial-vignette" />

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(rgba(225, 29, 72, 0.25) 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
      />
    </div>
  );
}

