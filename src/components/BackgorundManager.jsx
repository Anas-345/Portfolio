import { useState, useEffect, lazy, Suspense } from "react";

const ThreeBackground = lazy(() => import("./ThreeBackground"));
const ParticleCanvas = lazy(() => import("./ParticleCanvas"));

export default function BackgroundManager() {
  const [backgroundType, setBackgroundType] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      function determineDevicePerformance() {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (!gl) return "2D";

        const logicalProcessors = navigator.hardwareConcurrency || 4;
        const deviceMemory = navigator.deviceMemory || 4;
        const isDataSaver = navigator.connection?.saveData === true;

        const isHighEnd =
          logicalProcessors >= 4 && deviceMemory >= 4 && !isDataSaver;

        const isMobile =
          /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent,
          );

        if (isHighEnd && !isMobile) {
          return "3D";
        }
        return "2D";
      }

      setBackgroundType(determineDevicePerformance());
    }, 60);

    return () => clearTimeout(timer);
  }, []);

  if (!backgroundType) return null;

  return (
    <Suspense fallback={null}>
      {backgroundType === "3D" ? <ThreeBackground /> : <ParticleCanvas />}
    </Suspense>
  );
}
