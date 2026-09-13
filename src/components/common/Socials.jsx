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
          className="flex size-11 items-center justify-center rounded-full border border-rose-500/20 bg-rose-500/10 text-rose-200 transition duration-300 hover:-translate-y-1 hover:border-rose-400 hover:bg-rose-500 hover:text-white hover:shadow-[0_0_20px_rgba(225,29,72,0.6)]"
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

