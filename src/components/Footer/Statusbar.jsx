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
    <div className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-[#060e22]/80 px-6 py-3.5 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <span className="flex size-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-ping" />
        <span className="font-mono text-xs font-bold text-cyan-200 uppercase tracking-widest">
          PORTFOLIO SYSTEM // ANAS MUNIR
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-slate-400">
        <span className="flex items-center gap-1.5 text-cyan-300">
          <Orbit
            className="size-3.5 animate-spin"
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
