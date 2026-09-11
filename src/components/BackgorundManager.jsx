import { useState, useEffect } from "react";
import ThreeBackground from "./ThreeBackground";
import ParticleCanvas from "./ParticleCanvas";

export default function BackgroundManager() {
  const [backgroundType, setBackgroundType] = useState(null);

  useEffect(() => {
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
  }, []);

  if (!backgroundType) return null;

  return backgroundType === "3D" ? <ThreeBackground /> : <ParticleCanvas />;
}
