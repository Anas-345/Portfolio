import { useEffect, useState } from "react";
import { profile } from "../../data/profile";
import NavItems from "./NavItems";
import {
  Code2,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  User,
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "Origin", icon: User },
  { id: "skills", label: "Cosmos", icon: Code2 },
  { id: "experience", label: "Journey", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "contact", label: "Uplink", icon: Mail },
];

export default function FloatingNavHUD() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress =
        totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0;
      setScrollProgress(progress);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  function handleScrollTo(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <div className="fixed top-0 left-0 z-50 h-[2.5px] w-full bg-night/80 backdrop-blur-md">
        <div
          className="h-full bg-linear-to-r from-cyan-400 via-sky-400 to-purple-500 transition-all duration-100 ease-out shadow-[0_0_12px_#22d3ee,0_0_20px_#818cf8]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        aria-label="Cosmic Orbital Navigation Dock"
        className="fixed bottom-4 sm:bottom-6 left-1/2 z-50 -translate-x-1/2 transform transition-all duration-500 max-w-[calc(100vw-1rem)] sm:max-w-max"
      >
        <div className="relative flex items-center gap-1 sm:gap-2 rounded-full border border-cyan-400/25 bg-[#050b18]/95 p-1 sm:p-2 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(6,182,212,0.2)] backdrop-blur-3xl transition-all duration-300 hover:border-cyan-400/50">
          <div className="pointer-events-none absolute -inset-0.5 -z-10 rounded-full bg-linear-to-r from-cyan-500/20 via-indigo-500/15 to-purple-500/20 blur-md opacity-70" />

          <button
            onClick={() => handleScrollTo("home")}
            className="group/avatar relative flex size-8 sm:size-9.5 shrink-0 items-center justify-center rounded-full bg-linear-to-tr from-cyan-500 via-sky-500 to-indigo-600 font-display text-[10px] sm:text-xs font-extrabold text-white shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_25px_rgba(6,182,212,0.8)]"
            title={`${profile.name} // Warp to Origin`}
            aria-label="Warp to Home"
          >
            <span className="absolute -inset-1 rounded-full border border-cyan-400/40 opacity-0 group-hover/avatar:opacity-100 group-hover/avatar:animate-ping transition-opacity duration-300" />

            <span className="relative z-10">{profile.initials}</span>

            <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 scale-0 rounded-lg border border-cyan-400/40 bg-[#040816]/95 px-2.5 py-1 font-mono text-[10px] text-cyan-200 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-200 group-hover/avatar:scale-100 group-hover/avatar:opacity-100 whitespace-nowrap">
              HOME: {profile.name}
            </span>
          </button>

          <div
            className="h-4 sm:h-5 w-px bg-cyan-400/20 shadow-[0_0_6px_rgba(6,182,212,0.4)]"
            aria-hidden="true"
          />

          <NavItems navItems={navItems} activeSection={activeSection}/>

          <div
            className="hidden md:block h-5 w-px bg-cyan-400/20"
            aria-hidden="true"
          />

          <div className="hidden md:flex items-center gap-2 pr-2 pl-1">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            </span>
            <div className="flex flex-col text-left">
              <span className="font-mono text-[8px] text-slate-500">
                {Math.round(scrollProgress)}% ORBIT
              </span>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
