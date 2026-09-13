import { Compass, Mail, Terminal } from "lucide-react";
import { profile } from "../../data/profile";
import Socials from "../common/Socials";

const sectionLinks = [
  { label: "Origin [01]", href: "#home" },
  { label: "Bio / About [02]", href: "#about" },
  { label: "3D Tech Cosmos [03]", href: "#skills" },
  { label: "Project Deck [04]", href: "#projects" },
  { label: "Contact [05]", href: "#contact" },
];

export default function FooterBody() {
  return (
    <div className="grid gap-12 md:grid-cols-12">
      <div className="md:col-span-5">
        <a href="#home" className="inline-flex items-center gap-3 group">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-rose-600 via-rose-500 to-amber-600 font-display text-base font-extrabold text-white shadow-[0_0_25px_rgba(225,29,72,0.5)] transition-transform duration-300 group-hover:scale-105">
            {profile.initials}
          </span>
          <div>
            <span className="font-display text-xl font-bold text-white block group-hover:text-rose-200 transition-colors">
              {profile.name}
            </span>
            <span className="font-mono text-xs text-rose-400">
              Full-Stack & 3D Systems Engineer
            </span>
          </div>
        </a>
        <p className="mt-4 max-w-sm font-mono text-xs leading-relaxed text-rose-100/70">
          Designing distributed web architecture, real-time engines, and
          immersive 3D WebGL user interfaces.
        </p>
        <div className="mt-6">
          <Socials />
        </div>
      </div>

      <div className="md:col-span-3">
        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-rose-400 flex items-center gap-2">
          <Compass className="size-3.5" />
          Hyperjump Matrix
        </h3>
        <ul className="mt-4 space-y-2.5 font-mono text-xs">
          {sectionLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-rose-200/70 transition-colors hover:text-amber-300 flex items-center gap-1.5"
              >
                <span className="text-rose-500 font-bold">›</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-4">
        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-rose-400 flex items-center gap-2">
          <Terminal className="size-3.5" />
          Direct Orbital Downlink
        </h3>
        <div className="mt-4 space-y-3 rounded-2xl border border-rose-500/20 bg-[#16070c]/90 p-4 font-mono text-xs">
          <div>
            <span className="text-[10px] text-rose-200/50 block uppercase">
              Primary Frequency
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="mt-0.5 inline-flex items-center gap-2 font-bold text-amber-300 transition hover:text-white"
            >
              <Mail className="size-3.5 text-rose-400" />
              {profile.email}
            </a>
          </div>

          <div className="pt-2 border-t border-rose-500/20 flex items-center justify-between text-rose-200/70">
            <span>Status:</span>
            <span className="text-emerald-300 font-semibold">
              {profile.status}
            </span>
          </div>

          <div className="pt-2 border-t border-rose-500/20 flex items-center justify-between text-rose-200/70">
            <span>Location:</span>
            <span className="text-white">{profile.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

