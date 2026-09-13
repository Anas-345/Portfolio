import useTiltCard from "../../hooks/useTiltCard";

export default function TiltCard({
  children,
  className = "",
  maxTilt = 12,
  spotlightColor = "rgba(225, 29, 72, 0.25)",
  ...props
}) {
  const {
    cardRef,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseMove,
    tilt,
    isHovered,
    spotlight,
  } = useTiltCard();

  return (
    <div
      ref={cardRef}
      onMouseMove={(e) => handleMouseMove(e, maxTilt)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${
          isHovered ? 1.02 : 1
        }, ${isHovered ? 1.02 : 1}, 1)`,
        transition: isHovered
          ? "transform 0.1s ease-out"
          : "transform 0.5s ease-out",
        transformStyle: "preserve-3d",
      }}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(400px circle at ${spotlight.x}px ${spotlight.y}px, ${spotlightColor}, transparent 80%)`,
        }}
      />

      <div style={{ transform: "translateZ(20px)" }} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}

