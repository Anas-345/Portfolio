import { Compass, Mail, Terminal } from "lucide-react";
import { profile } from "../../data/profile";
import Socials from "../common/Socials";

const sectionLinks = [
  { label: "Origin [01]", href: "#home" },
  { label: "Bio / About [02]", href: "#about" },
  { label: "3D Tech Cosmos [03]", href: "#skills" },
  { label: "Journey Timeline [04]", href: "#experience" },
  { label: "Project Deck [05]", href: "#projects" },
  { label: "Contact [06]", href: "#contact" },
];

export default function FooterBody() {
  return (
    <div className="grid gap-12 md:grid-cols-12">
      <div className="md:col-span-5">
        <a href="#home" className="inline-flex items-center gap-3 group">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500 via-sky-500 to-indigo-600 font-display text-base font-extrabold text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-transform duration-300 group-hover:scale-105">
            {profile.initials}
          </span>
          <div>
            <span className="font-display text-xl font-bold text-white block group-hover:text-cyan-200 transition-colors">
              {profile.name}
            </span>
            <span className="font-mono text-xs text-cyan-400">
              Full-Stack & 3D Systems Engineer
            </span>
          </div>
        </a>
        <p className="mt-4 max-w-sm font-mono text-xs leading-relaxed text-slate-400">
          Designing distributed web architecture, real-time engines, and
          immersive 3D WebGL user interfaces.
        </p>
        <div className="mt-6">
          <Socials />
        </div>
      </div>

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

      <div className="md:col-span-4">
        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2">
          <Terminal className="size-3.5" />
          Direct Orbital Downlink
        </h3>
        <div className="mt-4 space-y-3 rounded-2xl border border-white/8 bg-[#060c1c]/90 p-4 font-mono text-xs">
          <div>
            <span className="text-[10px] text-slate-500 block uppercase">
              Primary Frequency
            </span>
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
            <span className="text-emerald-300 font-semibold">
              {profile.status}
            </span>
          </div>

          <div className="pt-2 border-t border-white/6 flex items-center justify-between text-slate-400">
            <span>Location:</span>
            <span className="text-white">{profile.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
