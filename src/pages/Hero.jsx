import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  FolderGit2,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react'
import Socials from '../components/Socials.jsx'
import Reveal from '../components/Reveal.jsx'
import TiltCard from '../components/TiltCard.jsx'
import { profile } from '../data.js'

function useTypewriter(words, typingSpeed = 65, deletingSpeed = 30, pause = 1800) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((index) => (index + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? deletingSpeed : typingSpeed,
      )
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause])

  return text
}

const marqueeSkills = [
  'Three.js 3D',
  'React 19',
  'Node.js',
  'TypeScript',
  'PostgreSQL',
  'MongoDB',
  'Tailwind CSS',
  'Express.js',
  'REST APIs',
  'System Design',
  'WebGL Graphics',
  'Framer Motion',
  'Git & GitHub',
]

export default function Hero({ onCopyEmail }) {
  const typed = useTypewriter(profile.roles)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(profile.email)
    setCopied(true)
    if (onCopyEmail) onCopyEmail('Email copied to clipboard!')
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        {/* Animated Status Pill Badge */}
        <Reveal delay={0} direction="down">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-[#081126]/80 px-4 py-1.5 text-xs font-medium text-cyan-200 shadow-[0_0_25px_rgba(6,182,212,0.25)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(6,182,212,0.4)]">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            </span>
            <span className="font-semibold text-white">{profile.status}</span>
            <span className="hidden sm:inline text-cyan-400/60">•</span>
            <span className="hidden sm:inline text-slate-300">{profile.location}</span>
          </div>
        </Reveal>

        {/* Hero Title with Shimmer and Spring */}
        <Reveal delay={100} duration={850}>
          <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl leading-[1.1]">
            Hi, I&apos;m{' '}
            <span className="text-gradient-aurora animate-pulse-glow">
              {profile.name}
            </span>
          </h1>
        </Reveal>

        {/* Typewriter Subtitle */}
        <Reveal delay={200}>
          <p className="mt-6 flex h-10 items-center justify-center gap-2 text-xl font-bold sm:text-3xl text-slate-100">
            <span className="text-slate-400 font-medium">I build as a</span>
            <span className="text-gradient-cyan border-b-2 border-cyan-400/60 pb-0.5">
              {typed}
            </span>
            <span
              className="inline-block h-7 w-1 animate-pulse bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
              aria-hidden="true"
            />
          </p>
        </Reveal>

        {/* Tagline */}
        <Reveal delay={300}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.tagline}
          </p>
        </Reveal>

        {/* Action Buttons */}
        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-linear-to-r from-cyan-500 via-sky-500 to-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)]"
            >
              {/* Shimmer sweep */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

              <FolderGit2 className="size-4.5" />
              Explore Projects
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b1220]/70 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-400/60 hover:bg-white/10 hover:text-white"
            >
              <Sparkles className="size-4 text-cyan-300" />
              3D Tech Ecosystem
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b1220]/70 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-400/60 hover:bg-white/10 hover:text-white"
            >
              <Mail className="size-4 text-cyan-300" />
              Get In Touch
            </a>

            <button
              onClick={handleCopy}
              aria-label="Copy Email Address"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3.5 text-xs font-semibold text-slate-300 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-400/40 hover:text-cyan-200 hover:bg-white/10"
              title="Copy Email"
            >
              {copied ? (
                <>
                  <Check className="size-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="size-4 text-slate-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </Reveal>

        {/* Interactive Holographic Developer Terminal */}
        <Reveal delay={500} direction="scale">
          <div className="mx-auto mt-14 max-w-2xl text-left">
            <TiltCard
              maxTilt={7}
              spotlightColor="rgba(6, 182, 212, 0.25)"
              className="rounded-3xl border border-white/12 bg-[#070d1a]/95 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.15)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-500/50"
            >
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1326]/90 px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-rose-500/80 shadow-[0_0_6px_rgba(244,63,94,0.6)] inline-block" />
                  <span className="size-3 rounded-full bg-amber-500/80 shadow-[0_0_6px_rgba(245,158,11,0.6)] inline-block" />
                  <span className="size-3 rounded-full bg-emerald-500/80 shadow-[0_0_6px_rgba(16,185,129,0.6)] inline-block" />
                  <span className="ml-3 font-mono text-[11px] text-slate-400">developer.config.ts</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-400">
                  <Terminal className="size-3.5" />
                  <span>anas@portfolio</span>
                </div>
              </div>

              {/* Code Body */}
              <pre className="p-5 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
                <code>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-cyan-300">developer</span> = &#123;{'\n'}
                  {'  '}name: <span className="text-emerald-300">&apos;Anas Munir&apos;</span>,{'\n'}
                  {'  '}education: <span className="text-emerald-300">&apos;BS Computer Science (3rd Sem)&apos;</span>,{'\n'}
                  {'  '}focus: [<span className="text-amber-300">&apos;Full-Stack Architecture&apos;</span>, <span className="text-amber-300">&apos;3D WebGL Graphics&apos;</span>, <span className="text-amber-300">&apos;Realtime APIs&apos;</span>],{'\n'}
                  {'  '}stack: [<span className="text-sky-300">&apos;Three.js&apos;</span>, <span className="text-sky-300">&apos;React 19&apos;</span>, <span className="text-sky-300">&apos;Node.js&apos;</span>, <span className="text-sky-300">&apos;PostgreSQL&apos;</span>, <span className="text-sky-300">&apos;MongoDB&apos;</span>],{'\n'}
                  {'  '}status: <span className="text-cyan-400">&apos;Ready to ship & collaborate 🚀&apos;</span>{'\n'}
                  &#125;;
                </code>
              </pre>
            </TiltCard>
          </div>
        </Reveal>

        {/* Social Icons */}
        <Reveal delay={600}>
          <Socials className="mt-8 justify-center" />
        </Reveal>
      </div>

      {/* Skills Marquee Ticker */}
      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/8 bg-[#040814]/80 py-3.5 backdrop-blur-xl">
        <div className="flex w-max animate-marquee gap-10">
          {[...marqueeSkills, ...marqueeSkills].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Sparkles className="size-3 text-cyan-400" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
