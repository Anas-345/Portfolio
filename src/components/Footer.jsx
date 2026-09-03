import { useEffect, useState } from 'react'
import { ArrowUp, Compass, Cpu, Heart, Mail, Orbit, Radio, Rocket, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import Socials from './common/Socials.jsx'
import { profile } from '../data/profile.js'

const sectionLinks = [
  { label: 'Origin [01]', href: '#home' },
  { label: 'Bio / About [02]', href: '#about' },
  { label: '3D Cosmos [03]', href: '#skills' },
  { label: 'Journey Timeline [04]', href: '#experience' },
  { label: 'Project Deck [05]', href: '#projects' },
  { label: 'Quantum Uplink [06]', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const [missionTime, setMissionTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setMissionTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Karachi',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer className="relative border-t border-cyan-400/20 bg-[#030713]/95 px-6 pt-16 pb-28 backdrop-blur-2xl">
      {/* Top Cosmic Constellation Ambient Glow Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 shadow-[0_0_15px_#22d3ee]" />

      <div className="mx-auto max-w-6xl">
        {/* Deep Space Mission Telemetry Bar */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-[#060e22]/80 px-6 py-3.5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex size-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-ping" />
            <span className="font-mono text-xs font-bold text-cyan-200 uppercase tracking-widest">
              MISSION CONTROL // ORBITAL STATION
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-cyan-300">
              <Orbit className="size-3.5 animate-spin" style={{ animationDuration: '10s' }} />
              STATION TIME (PKT): <span className="text-white font-bold">{missionTime || '12:00:00'}</span>
            </span>
            <span className="flex items-center gap-1.5 text-emerald-300">
              <ShieldCheck className="size-3.5" />
              SYSTEMS: 100% NOMINAL
            </span>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand & Cosmic Bio (5 cols) */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 via-sky-500 to-indigo-600 font-display text-base font-extrabold text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-transform duration-300 group-hover:scale-105">
                {profile.initials}
              </span>
              <div>
                <span className="font-display text-xl font-bold text-white block group-hover:text-cyan-200 transition-colors">
                  {profile.name}
                </span>
                <span className="font-mono text-xs text-cyan-400">Full-Stack & 3D Systems Engineer</span>
              </div>
            </a>
            <p className="mt-4 max-w-sm font-mono text-xs leading-relaxed text-slate-400">
              Designing distributed web architecture, real-time engines, and immersive 3D WebGL user interfaces.
            </p>
            <div className="mt-6">
              <Socials />
            </div>
          </div>

          {/* Quick Hyperjump Links (3 cols) */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2">
              <Compass className="size-3.5" />
              Hyperjump Matrix
            </h3>
            <ul className="mt-4 space-y-2.5 font-mono text-xs">
              {sectionLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-cyan-300 flex items-center gap-1.5"
                  >
                    <span className="text-cyan-500 font-bold">›</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Transmission Terminal (4 cols) */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2">
              <Terminal className="size-3.5" />
              Direct Orbital Downlink
            </h3>
            <div className="mt-4 space-y-3 rounded-2xl border border-white/8 bg-[#060c1c]/90 p-4 font-mono text-xs">
              <div>
                <span className="text-[10px] text-slate-500 block uppercase">Primary Frequency</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-0.5 inline-flex items-center gap-2 font-bold text-cyan-300 transition hover:text-white"
                >
                  <Mail className="size-3.5 text-cyan-400" />
                  {profile.email}
                </a>
              </div>

              <div className="pt-2 border-t border-white/6 flex items-center justify-between text-slate-400">
                <span>Status:</span>
                <span className="text-emerald-300 font-semibold">{profile.status}</span>
              </div>

              <div className="pt-2 border-t border-white/6 flex items-center justify-between text-slate-400">
                <span>Location:</span>
                <span className="text-white">{profile.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Orbit Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row font-mono text-xs text-slate-500">
          <p>© {year} {profile.name} // All Systems Operational.</p>

          <p className="flex items-center gap-1.5">
            Engineered with{' '}
            <Sparkles className="size-3 text-cyan-400 animate-pulse" aria-hidden="true" /> using{' '}
            <span className="font-bold text-cyan-300">Three.js</span>,{' '}
            <span className="font-bold text-sky-300">React 19</span> &{' '}
            <span className="font-bold text-indigo-300">Tailwind</span>
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 font-bold text-cyan-300 transition-all hover:bg-cyan-500 hover:text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]"
          >
            <span>Warp To Top</span>
            <Rocket className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
