import { Mail } from "lucide-react";
import BrandIcon from "./BrandIcon.jsx";
import { socials } from "../../data/socials.js";

export default function Socials({ className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target={social.href.startsWith("mailto") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={social.name}
          className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300"
        >
          {social.icon === "Mail" ? (
            <Mail className="size-5" />
          ) : (
            <BrandIcon name={social.icon} className="size-5" />
          )}
        </a>
      ))}
    </div>
  );
}
