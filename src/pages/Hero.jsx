import Socials from "../components/common/Socials.jsx";
import Reveal from "../components/common/Reveal.jsx";
import HeroHead from "../components/hero/HeroHead.jsx";
import HeroBtns from "../components/hero/HeroBtns.jsx";
import HeroTerminal from "../components/hero/HeroTerminal.jsx";

export default function Hero({ onCopyEmail }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <HeroHead />

        <HeroBtns onCopyEmail={onCopyEmail} />

        <HeroTerminal />

        <Reveal delay={600}>
          <Socials className="mt-8 justify-center" />
        </Reveal>
      </div>
    </section>
  );
}
