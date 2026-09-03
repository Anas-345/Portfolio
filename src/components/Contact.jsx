import { useState } from 'react'
import {
  Activity,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Globe,
  Mail,
  MapPin,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wifi,
  Zap,
} from 'lucide-react'
import BrandIcon from './common/BrandIcon.jsx'
import SectionHeading from './common/SectionHeading.jsx'
import Reveal from './common/Reveal.jsx'
import { socials } from '../data/socials.js'
import { profile } from '../data/profile.js'

export default function Contact({ onCopyEmail }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [transmitting, setTransmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setTransmitting(true)
    setTimeout(() => {
      setTransmitting(false)
      setSent(true)
    }, 1200)
  }

  const resetForm = () => {
    setForm({ name: '', email: '', subject: '', message: '' })
    setSent(false)
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email)
    setCopied(true)
    if (onCopyEmail) onCopyEmail('Quantum uplink frequency copied!')
    setTimeout(() => setCopied(false), 2500)
  }

  const inputClasses =
    'w-full rounded-2xl border border-white/10 bg-[#040816]/80 px-4 py-3.5 font-mono text-xs text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-cyan-400 focus:bg-[#071026] focus:ring-2 focus:ring-cyan-500/25 shadow-inner'

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Subspace Comms & Quantum Uplink"
            title="Initiate Contact // Transmit To Orbit"
            description="Establish a direct sub-space communication stream. Open to software engineering roles, full-stack architecture discussions, and innovative web collaborations."
          />
        </Reveal>

        {/* Live Cosmic Relay Signal Bar */}
        <Reveal delay={60}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-400/20 bg-[#050c1e]/80 px-5 py-3 shadow-[0_0_20px_rgba(6,182,212,0.1)] backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              </span>
              <span className="font-mono text-xs font-semibold text-cyan-200">
                RELAY: LAHORE_STATION_ALPHA
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="font-mono text-xs text-slate-400 hidden sm:inline">
                FREQ: 1420.405 MHz (HYDROGEN LINE)
              </span>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Wifi className="size-3.5" />
                SIGNAL: 99.9%
              </span>
              <span className="flex items-center gap-1.5 text-cyan-300">
                <ShieldCheck className="size-3.5" />
                QUANTUM AES-512
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Column: Direct Cosmic Coordinates & Channels (5 cols) */}
          <Reveal className="lg:col-span-5" delay={100}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#060e20]/90 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.1)] backdrop-blur-2xl">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                    <Radio className="size-3 text-cyan-400 animate-pulse" />
                    DIRECT UPLINK CHANNELS
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Direct Station Coordinates
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Transmit inquiries through secure orbital channels. Guaranteed response within 24 standard solar hours.
                </p>

                {/* Direct Comms Card */}
                <div className="mt-6 rounded-2xl border border-cyan-400/25 bg-[#030917] p-4 shadow-[0_0_20px_rgba(6,182,212,0.12)]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                        <Mail className="size-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                          Primary Transmission Node
                        </span>
                        <p className="font-mono text-xs font-bold text-white">
                          {profile.email}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy direct email address"
                      title="Copy Transmission Address"
                      className="flex size-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 transition hover:bg-cyan-500 hover:text-white hover:scale-105"
                    >
                      {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                    </button>
                  </div>
                </div>

                {/* Celestial Social Relays */}
                <div className="mt-5 space-y-2.5">
                  {socials.map((channel) => (
                    <a
                      key={channel.name}
                      href={channel.href}
                      target={channel.href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/8 bg-[#040816]/70 p-3.5 transition duration-300 hover:border-cyan-400/50 hover:bg-[#091530] hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-8.5 items-center justify-center rounded-lg bg-white/5 text-slate-300 transition duration-300 group-hover:bg-cyan-500 group-hover:text-white">
                          {channel.icon === 'Mail' ? (
                            <Mail className="size-4" />
                          ) : (
                            <BrandIcon name={channel.icon} className="size-4" />
                          )}
                        </span>
                        <div>
                          <span className="block font-mono text-xs font-bold text-white group-hover:text-cyan-200">
                            {channel.name}
                          </span>
                          <span className="block font-mono text-[10px] text-slate-400">
                            {channel.handle}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-slate-500 group-hover:text-cyan-300 transition-colors">
                        [CONNECT ↗]
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Station Geographic Beacon */}
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/8 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-cyan-400 shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <span className="text-[10px] text-cyan-400 font-semibold">UTC+05:00</span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Quantum Transmission Terminal (7 cols) */}
          <Reveal className="lg:col-span-7" delay={180}>
            <div className="h-full rounded-3xl border border-white/10 bg-[#060e20]/90 p-7 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.1)] backdrop-blur-2xl">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="relative flex size-20 items-center justify-center rounded-3xl bg-linear-to-br from-cyan-500 to-indigo-600 text-white shadow-[0_0_40px_rgba(6,182,212,0.5)] animate-bounce">
                    <CheckCircle2 className="size-10" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white">
                    Transmission Dispatched!
                  </h3>
                  <div className="mt-3 rounded-xl border border-cyan-400/30 bg-[#030917] p-3 font-mono text-xs text-cyan-200">
                    HASH: 0x7F9A...{Math.random().toString(36).substring(2, 8).toUpperCase()} // PACKET DELIVERED
                  </div>
                  <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-slate-300">
                    Thank you {form.name ? `, ${form.name}` : ''}! Your transmission payload has entered the orbital queue. Anas will establish a downlink with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-7 py-2.5 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500 hover:text-white"
                  >
                    Transmit Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
                  {/* Terminal Header Bar */}
                  <div className="flex items-center justify-between border-b border-white/8 pb-3 text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-2">
                      <Terminal className="size-3.5 text-cyan-400" />
                      <span className="text-white font-semibold">QUANTUM_TRANSMITTER_V2.0</span>
                    </div>
                    <span className="text-cyan-300 text-[11px]">[ENCRYPTED CHANNEL]</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                        [TRANSMITTER_ID: YOUR NAME]
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Commander Shepard"
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                        [RETURN_FREQUENCY: EMAIL]
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="shepard@normandy.space"
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                      [COMMUNICATION_TOPIC]
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project Uplink / Full-Stack Role / Engineering Discussion"
                      className={inputClasses}
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <label htmlFor="message" className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                      [PAYLOAD_DATA_STREAM]
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your transmission coordinates, project specs, or inquiry here..."
                      rows={5}
                      className={`${inputClasses} flex-1 resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={transmitting}
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 px-8 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] disabled:opacity-75"
                  >
                    {/* Energy sweep */}
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    
                    {transmitting ? (
                      <>
                        <Activity className="size-4 animate-spin" />
                        <span>Encrypting & Transmitting to Orbit...</span>
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        <span>Transmit Subspace Message</span>
                        <Zap className="size-3.5 text-cyan-200" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
