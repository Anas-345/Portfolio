import { Orbit, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

export default function Statusbar() {
  const [missionTime, setMissionTime] = useState("");

  useEffect(() => {
    function updateTime() {
      const now = new Date();
      setMissionTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Karachi",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    }
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-rose-500/25 bg-[#16070b]/90 px-6 py-3.5 backdrop-blur-md shadow-[0_0_20px_rgba(225,29,72,0.15)]">
      <div className="flex items-center gap-3">
        <span className="flex size-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e] animate-ping" />
        <span className="font-mono text-xs font-bold text-rose-200 uppercase tracking-widest">
          PORTFOLIO SYSTEM // ANAS MUNIR
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-rose-200/70">
        <span className="flex items-center gap-1.5 text-amber-300">
          <Orbit
            className="size-3.5 animate-spin text-amber-400"
            style={{ animationDuration: "10s" }}
          />
          LOCAL TIME (PKT):{" "}
          <span className="text-white font-bold">
            {missionTime || "12:00:00"}
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-emerald-300">
          <ShieldCheck className="size-3.5" />
          STATUS: OPEN TO OPPORTUNITIES
        </span>
      </div>
    </div>
  );
}

