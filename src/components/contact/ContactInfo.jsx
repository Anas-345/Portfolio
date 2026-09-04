import { useState } from "react";
import { Check, Copy, Mail, MapPin, Radio } from "lucide-react";
import Reveal from "../common/Reveal";
import { socials } from "../../data/socials";
import BrandIcon from "../common/BrandIcon";
import { profile } from "../../data/profile";

export default function ContactInfo({ onCopyEmail }) {
  const [copied, setCopied] = useState(false);

  function handleCopyEmail() {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    if (onCopyEmail) onCopyEmail("Email copied!");
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <Reveal className="lg:col-span-5" delay={100}>
      <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#060e20]/90 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.1)] backdrop-blur-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
              <Radio className="size-3 text-cyan-400 animate-pulse" />
              LET'S CONNECT
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold text-white">
            Let's Build Something
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Have a project, opportunity, or idea worth discussing? Feel free to
            reach out — I’m always open to building, collaborating, and
            exploring interesting problems.
          </p>

          <div className="mt-6 rounded-2xl border border-cyan-400/25 bg-[#030917] p-4 shadow-[0_0_20px_rgba(6,182,212,0.12)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  <Mail className="size-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                    DIRECT CONTACT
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
                {copied ? (
                  <Check className="size-4 text-emerald-400" />
                ) : (
                  <Copy className="size-4" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            {socials.map((channel) => (
              <a
                key={channel.name}
                href={channel.href}
                target={
                  channel.href.startsWith("mailto") ? undefined : "_blank"
                }
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/8 bg-[#040816]/70 p-3.5 transition duration-300 hover:border-cyan-400/50 hover:bg-[#091530] hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-8.5 items-center justify-center rounded-lg bg-white/5 text-slate-300 transition duration-300 group-hover:bg-cyan-500 group-hover:text-white">
                    {channel.icon === "Mail" ? (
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

        <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/8 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin className="size-3.5 text-cyan-400 shrink-0" />
            <span>{profile.location}</span>
          </div>
          <span className="text-[10px] text-cyan-400 font-semibold">
            UTC+05:00
          </span>
        </div>
      </div>
    </Reveal>
  );
}
