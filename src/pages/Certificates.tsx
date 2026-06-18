import { motion } from "framer-motion";
import { Award, ExternalLink, CheckCircle2 } from "lucide-react";
import FadeIn from "../components/layout/FadeIn";
import { certificates } from "../data";

const badgeSymbols: Record<string, string> = {
  meta: "◈",
  aws: "◉",
  google: "◐",
  fcc: "◑",
};

export default function Certificates() {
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
          Verified credentials
        </motion.p>
        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95] text-[var(--color-ink)]"
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Certificates &{" "}
            <span className="text-[var(--color-accent)] italic">Awards</span>
          </motion.h1>
        </div>
        <motion.p
          className="font-body text-[var(--color-ink-light)] mt-6 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          Continuous learning is a core part of my practice. Here are credentials
          that have shaped my engineering and design thinking.
        </motion.p>
        <motion.div
          className="rule mt-8"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </section>

      {/* ── Certificates Grid ── */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <FadeIn key={cert.id} delay={i * 0.1}>
              <div className="group border border-[var(--color-rule)] hover:border-[var(--color-accent)] transition-all duration-400 relative overflow-hidden h-full">
                {/* Accent side bar */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-400 group-hover:w-1"
                  style={{ background: cert.color }}
                />

                <div className="p-8 pl-10">
                  {/* Badge icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 flex items-center justify-center border-2 text-xl font-display"
                        style={{
                          borderColor: cert.color,
                          color: cert.color,
                        }}
                      >
                        {badgeSymbols[cert.badge] || "◇"}
                      </div>
                      <div>
                        <p
                          className="font-mono text-xs font-medium tracking-widest uppercase"
                          style={{ color: cert.color }}
                        >
                          {cert.issuer}
                        </p>
                        <p className="font-mono text-xs text-[var(--color-ink-muted)]">
                          {cert.date}
                        </p>
                      </div>
                    </div>
                    <CheckCircle2
                      size={18}
                      className="text-[var(--color-ink-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300 shrink-0"
                    />
                  </div>

                  {/* Title */}
                  <h2 className="font-display text-xl md:text-2xl font-light text-[var(--color-ink)] mb-3 group-hover:text-[var(--color-accent)] transition-colors duration-300 leading-snug">
                    {cert.title}
                  </h2>

                  {/* Description */}
                  <p className="font-body text-sm text-[var(--color-ink-light)] leading-relaxed mb-6">
                    {cert.description}
                  </p>

                  {/* Verify link */}
                  <div className="pt-4 border-t border-[var(--color-rule)]">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors duration-200 group/link"
                    >
                      <Award size={12} />
                      Verify Certificate
                      <ExternalLink
                        size={10}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── Learning philosophy ── */}
      <FadeIn>
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <div className="border border-[var(--color-rule)] p-10 md:p-14 relative overflow-hidden">
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-5 blur-3xl"
              style={{ background: "var(--color-accent)" }}
            />
            <p className="font-mono text-xs text-[var(--color-accent)] tracking-widest uppercase mb-4">
              Philosophy
            </p>
            <blockquote className="font-display text-3xl md:text-4xl font-light text-[var(--color-ink)] leading-snug max-w-3xl relative z-10">
              "The best engineers are perpetual students. Every project is a chance
              to learn something{" "}
              <span className="text-[var(--color-accent)] italic">profoundly new</span>."
            </blockquote>
            <p className="font-mono text-xs text-[var(--color-ink-muted)] mt-6">
              — Chiamaka Faith Nwokolo
            </p>
          </div>
        </section>
      </FadeIn>
    </main>
  );
}