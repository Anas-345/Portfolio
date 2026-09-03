import { useEffect, useState } from 'react'
import {
  Code2,
  Compass,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Orbit,
  Radio,
  Sparkles,
  User,
  Zap,
} from 'lucide-react'
import { profile } from '../data.js'

const navItems = [
  { id: 'home', label: 'Home', icon: Home, code: '01' },
  { id: 'about', label: 'Origin', icon: User, code: '02' },
  { id: 'skills', label: 'Cosmos', icon: Code2, code: '03' },
  { id: 'experience', label: 'Journey', icon: GraduationCap, code: '04' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, code: '05' },
  { id: 'contact', label: 'Uplink', icon: Mail, code: '06' },
]

export default function FloatingNavHUD() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY
      const progress = totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0
      setScrollProgress(progress)

      // Section tracking
      const sections = navItems.map((item) => document.getElementById(item.id))
      const scrollPosition = window.scrollY + window.innerHeight * 0.35

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section) {
          const top = section.offsetTop
          if (scrollPosition >= top) {
            setActiveSection(navItems[i].id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Top Cosmic Quantum Altitude Progress Bar */}
      <div className="fixed top-0 left-0 z-50 h-[2.5px] w-full bg-[#030712]/80 backdrop-blur-md">
        <div
          className="h-full bg-linear-to-r from-cyan-400 via-sky-400 to-purple-500 transition-all duration-100 ease-out shadow-[0_0_12px_#22d3ee,0_0_20px_#818cf8]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Cosmic Flight Deck HUD Island */}
      <nav
        aria-label="Cosmic Orbital Navigation Dock"
        className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transform transition-all duration-500"
      >
        <div className="relative flex items-center gap-1.5 sm:gap-2 rounded-full border border-cyan-400/25 bg-[#050b18]/90 p-1.5 sm:p-2 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(6,182,212,0.2)] backdrop-blur-3xl transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_40px_rgba(6,182,212,0.35)]">
          
          {/* Holographic Ambient Glow Edge */}
          <div className="pointer-events-none absolute -inset-0.5 -z-10 rounded-full bg-linear-to-r from-cyan-500/20 via-indigo-500/15 to-purple-500/20 blur-md opacity-70" />

          {/* Pulsar Core Avatar Button */}
          <button
            onClick={() => scrollTo('home')}
            className="group/avatar relative flex size-9.5 shrink-0 items-center justify-center rounded-full bg-linear-to-tr from-cyan-500 via-sky-500 to-indigo-600 font-display text-xs font-extrabold text-white shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_25px_rgba(6,182,212,0.8)]"
            title={`${profile.name} // Warp to Origin`}
            aria-label="Warp to Home"
          >
            {/* Pulsing Orbital Ring */}
            <span className="absolute -inset-1 rounded-full border border-cyan-400/40 opacity-0 group-hover/avatar:opacity-100 group-hover/avatar:animate-ping transition-opacity duration-300" />
            
            <span className="relative z-10">{profile.initials}</span>

            {/* Orbit Tooltip */}
            <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 scale-0 rounded-lg border border-cyan-400/40 bg-[#040816]/95 px-2.5 py-1 font-mono text-[10px] text-cyan-200 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-200 group-hover/avatar:scale-100 group-hover/avatar:opacity-100 whitespace-nowrap">
              STATION: {profile.name}
            </span>
          </button>

          {/* Starlight Divider */}
          <div className="h-5 w-px bg-cyan-400/20 shadow-[0_0_6px_rgba(6,182,212,0.4)]" aria-hidden="true" />

          {/* Navigation Celestial Nodes */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  aria-label={`Jump to ${item.label}`}
                  className={`group/node relative flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/25 via-sky-500/20 to-indigo-500/25 text-white border border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,212,0.35)] scale-105'
                      : 'text-slate-400 hover:bg-white/6 hover:text-slate-100 hover:border-white/10'
                  }`}
                >
                  <Icon
                    className={`size-4 transition-transform duration-300 group-hover/node:scale-115 ${
                      isActive ? 'text-cyan-300 drop-shadow-[0_0_8px_#22d3ee]' : 'text-slate-400 group-hover/node:text-cyan-200'
                    }`}
                  />

                  {/* Label on desktop or active state */}
                  <span
                    className={`hidden sm:inline-block font-mono tracking-tight transition-all duration-300 ${
                      isActive ? 'font-bold text-white' : 'text-slate-400'
                    }`}
                  >
                    {item.label}
                  </span>

                  {/* Active Celestial Starlight Pip on mobile */}
                  {isActive && (
                    <span className="sm:hidden size-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
                  )}

                  {/* Cosmic Coordinates Tooltip */}
                  <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 scale-0 rounded-lg border border-cyan-400/30 bg-[#060e20]/95 px-3 py-1 font-mono text-[10px] text-cyan-200 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-200 group-hover/node:scale-100 group-hover/node:opacity-100 whitespace-nowrap">
                    [{item.code}] // {item.label.toUpperCase()}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Starlight Divider */}
          <div className="hidden sm:block h-5 w-px bg-cyan-400/20" aria-hidden="true" />

          {/* Cosmic Subspace Beacon Telemetry */}
          <div className="hidden sm:flex items-center gap-2 pr-2 pl-1">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            </span>
            <div className="flex flex-col text-left">
              <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-cyan-300">
                UPLINK READY
              </span>
              <span className="font-mono text-[8px] text-slate-500">
                {Math.round(scrollProgress)}% ORBIT
              </span>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
