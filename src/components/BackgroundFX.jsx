export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Top Left Cyan Aurora Mesh Orb */}
      <div className="absolute -top-32 -left-32 size-[500px] rounded-full bg-cyan-500/18 blur-[130px] animate-aurora-1" />

      {/* Top Right Indigo/Violet Aurora Mesh Orb */}
      <div
        className="absolute top-1/4 -right-40 size-[550px] rounded-full bg-indigo-600/18 blur-[140px] animate-aurora-2"
        style={{ animationDelay: '-6s' }}
      />

      {/* Center Deep Violet Glow */}
      <div
        className="absolute top-1/2 left-1/4 size-[450px] rounded-full bg-purple-600/12 blur-[130px] animate-pulse-glow"
        style={{ animationDelay: '-3s' }}
      />

      {/* Bottom Emerald/Teal Horizon Orb */}
      <div
        className="absolute -bottom-40 right-1/4 size-[500px] rounded-full bg-teal-500/15 blur-[140px] animate-aurora-1"
        style={{ animationDelay: '-9s' }}
      />

      {/* Background Architectural Grid Pattern with radial fade */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 bg-radial-vignette" />

      {/* Subtle Noise / Grain Overlay effect */}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />
    </div>
  )
}
