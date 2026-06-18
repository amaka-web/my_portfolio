import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail, MapPin, CheckCircle2 } from "lucide-react";
import FadeIn from "../components/layout/FadeIn";
import { personal } from "../data";

type FormState = "idle" | "sending" | "sent" | "error";

const socials = [
  { icon: Github, label: "GitHub", handle: "@chiamaka-nwokolo", href: personal.github },
  { icon: Linkedin, label: "LinkedIn", handle: "in/chiamaka-nwokolo", href: personal.linkedin },
  { icon: Twitter, label: "Twitter", handle: "@chiamaka_dev", href: personal.twitter },
  { icon: Mail, label: "Email", handle: personal.email, href: `mailto:${personal.email}` },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<FormState>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    // Simulate send (replace with your form service)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
  };

  const inputClass =
    "w-full px-4 py-3 bg-transparent border border-[var(--color-rule)] font-body text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-200";

  return (
    <main className="pt-28 min-h-screen">
      {/* ── Header ── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <motion.p
          className="font-mono text-xs text-[var(--color-accent)] tracking-[0.25em] uppercase mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Open to opportunities
        </motion.p>
        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95] text-[var(--color-ink)]"
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Get In{" "}
            <span className="text-[var(--color-accent)] italic">Touch</span>
          </motion.h1>
        </div>
        <motion.div
          className="rule mt-8"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </section>

      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="grid md:grid-cols-12 gap-14">
          {/* ── Left — Info ── */}
          <div className="md:col-span-4 flex flex-col gap-10">
            <FadeIn direction="left">
              <p className="font-body text-[var(--color-ink-light)] leading-relaxed">
                I'm currently open to full-time frontend roles, freelance projects, and
                interesting collaborations. Whether you have a project brief or just want
                to say hello — I'd love to hear from you.
              </p>
            </FadeIn>

            {/* Availability badge */}
            <FadeIn direction="left" delay={0.1}>
              <div className="flex items-center gap-3 p-4 border border-[var(--color-rule)]">
                <div className="relative">
                  <span className="block w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-50" />
                </div>
                <div>
                  <p className="font-mono text-xs text-[var(--color-ink)] font-medium">
                    Available for Work
                  </p>
                  <p className="font-mono text-xs text-[var(--color-ink-muted)]">
                    Response within 24 hours
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Location */}
            <FadeIn direction="left" delay={0.15}>
              <div className="flex items-center gap-2 text-[var(--color-ink-muted)]">
                <MapPin size={14} className="text-[var(--color-accent)]" />
                <span className="font-mono text-xs">{personal.location}</span>
              </div>
            </FadeIn>

            {/* Socials */}
            <FadeIn direction="left" delay={0.2}>
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs text-[var(--color-ink-muted)] tracking-widest uppercase mb-1">
                  Find me online
                </p>
                {socials.map(({ icon: Icon, label, handle, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-8 h-8 border border-[var(--color-rule)] flex items-center justify-center group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-all duration-200">
                      <Icon size={13} />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[var(--color-ink-muted)] leading-none">{label}</p>
                      <p className="font-body text-sm text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
                        {handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* ── Right — Form ── */}
          <div className="md:col-span-8">
            {status === "sent" ? (
              <FadeIn>
                <div className="flex flex-col items-center justify-center gap-5 py-20 border border-[var(--color-rule)] text-center px-8">
                  <CheckCircle2 size={40} className="text-[var(--color-accent)]" />
                  <div>
                    <h3 className="font-display text-3xl font-light text-[var(--color-ink)]">
                      Message Sent!
                    </h3>
                    <p className="font-body text-sm text-[var(--color-ink-muted)] mt-2">
                      Thank you, {form.name}. I'll get back to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => { setStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="font-mono text-xs text-[var(--color-accent)] hover:underline mt-2"
                  >
                    Send another message →
                  </button>
                </div>
              </FadeIn>
            ) : (
              <FadeIn delay={0.1}>
                <div className="border border-[var(--color-rule)] p-8 md:p-10">
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs text-[var(--color-ink-muted)] tracking-widest uppercase">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClass}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs text-[var(--color-ink-muted)] tracking-widest uppercase">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 mb-4">
                    <label className="font-mono text-xs text-[var(--color-ink-muted)] tracking-widest uppercase">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className={inputClass}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 mb-8">
                    <label className="font-mono text-xs text-[var(--color-ink-muted)] tracking-widest uppercase">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, role, or just say hi…"
                      rows={6}
                      className={`${inputClass} resize-none`}
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs text-[var(--color-ink-muted)]">
                      * Required fields
                    </p>
                    <button
                      onClick={handleSubmit}
                      disabled={status === "sending" || !form.name || !form.email || !form.message}
                      className="inline-flex items-center gap-2 px-7 py-3 bg-[var(--color-ink)] text-white font-body text-sm hover:bg-[var(--color-accent)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 group"
                    >
                      {status === "sending" ? (
                        <>
                          <span className="animate-spin inline-block w-3 h-3 border border-white border-t-transparent rounded-full" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send
                            size={13}
                            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                          />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </FadeIn>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}