import { useState } from "react";
import SectionHeading from "../components/common/SectionHeading.jsx";
import Reveal from "../components/common/Reveal.jsx";
import ContactInfo from "../components/contact/ContactInfo.jsx";
import ContactForm from "../components/contact/ContactForm.jsx";
import ContactMessageSent from "../components/contact/ContactMessageSent.jsx";

export default function Contact({ onCopyEmail }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function resetForm() {
    setForm({ name: "", email: "", subject: "", message: "" });
    setSent(false);
  }

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Connect & Collaborate"
            title="Have an Idea? Let’s Talk."
            description="Whether it’s a project, an opportunity, or an interesting technical problem, I’m always open to connecting, collaborating, and exploring what we can build."
          />
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-stretch">
          <ContactInfo onCopyEmail={onCopyEmail} />

          <Reveal className="lg:col-span-7" delay={180}>
            <div className="h-full rounded-3xl border border-white/10 bg-[#060e20]/90 p-7 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.1)] backdrop-blur-2xl">
              {sent ? (
                <ContactMessageSent form={form} resetForm={resetForm} />
              ) : (
                <ContactForm setForm={setForm} setSent={setSent} form={form} />
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
