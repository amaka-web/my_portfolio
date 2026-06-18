import { motion } from "framer-motion";
import { Download, MapPin, Coffee, Code2, Palette, Zap } from "lucide-react";
import FadeIn from "../components/layout/FadeIn";
import { personal, skills } from "../data";

const funFacts = [
  { icon: Coffee, text: "I debug best at 11pm with tea, not coffee (the irony)." },
  { icon: Code2, text: "I've read the React source code for fun. Twice." },
  { icon: Palette, text: "I maintain a Figma library of UI patterns I love." },
  { icon: Zap, text: "Web performance is my love language. 100 Lighthouse scores spark joy." },
];

const skillCategories = [
  { label: "Core Stack", items: skills.core, accent: "#7a7a7a" },
  { label: "Styling & Motion", items: skills.styling, accent: "#4a8c6f" },
  { label: "Tools & Workflow", items: skills.tools, accent: "#7b5ea7" },
  { label: "Currently Learning", items: skills.learning, accent: "#2d6ec4" },
];

const timeline = [
  
  {
    year: "2023",
    title: "Frontend Developer",
    company: "self-learning",
    desc: "used platforms like Udemy,freecodecamp YouTube, and documentation to learn React, TypeScript, and modern frontend development practices. Built several personal projects to apply my skills and gain practical experience.",
  },
  {
    year: "2024",
    title: "Joined AltSchool Africa",
    company: "none (self-directed learning)",
    desc: "Shipped React features end-to-end, learned to love TypeScript.",
  }
];

export default function About() {
  return (
    <main className="pt-28 min-h-screen">
      {/* ── Header ── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <motion.p
          className="font-mono text-xs text-[var(--accent)] tracking-[0.25em] uppercase mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          The human behind the code
        </motion.p>
        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95] text-[var(--text-primary)]"
            initial={{ y: 70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            About <span className="text-[var(--accent)] italic">Me</span>
          </motion.h1>
        </div>
        <motion.div
          className="rule mt-8"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
      </section>

      {/* ── Bio ── */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          {/* Portrait placeholder */}
          <FadeIn className="md:col-span-4" direction="left">
            <div className="relative">
              <div
                className="w-full aspect-[3/4] bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center relative overflow-hidden"
              >
                {/* Abstract portrait */}
                <div className="w-3/4 aspect-square bg-linear-to-tr from-[var(--accent)] to-[var(--color-cream)] rounded-lg overflow-hidden">
                  <img src="public/profile.jpeg" alt="profile" />
                </div>
                {/* Accent corner */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[var(--accent)]" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[var(--accent)]" />
              </div>

              {/* Location badge */}
              <div className="absolute -bottom-5 -right-5 bg-[var(--text-primary)] text-[var(--bg-primary)] px-4 py-2 flex items-center gap-2">
                <MapPin size={12} className="text-[var(--accent)]" />
                <span className="font-mono text-xs">{personal.location}</span>
              </div>
            </div>
          </FadeIn>

          {/* Bio text */}
          <div className="md:col-span-8 flex flex-col gap-8">
            <FadeIn delay={0.1}>
              <p className="font-display text-2xl md:text-3xl font-light text-[var(--color-ink)] leading-snug">
                I build interfaces that sit at the intersection of{" "}
                <span className="text-[var(--color-accent)] italic">engineering precision</span>{" "}
                and <span className="italic">creative craft</span>.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="font-body text-[var(--color-ink-light)] leading-relaxed">{personal.bio}</p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="font-body text-[var(--color-ink-light)] leading-relaxed">{personal.bioExtended}</p>
            </FadeIn>
            <FadeIn delay={0.35}>
              <a
                href={personal.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--text-primary)] text-[var(--text-primary)] font-body text-sm hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-all duration-300 group w-fit"
              >
                <Download size={14} className="group-hover:translate-y-0.5 transition-transform duration-200" />
                Download Résumé
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <FadeIn>
          <div className="mb-10">
            <p className="font-mono text-xs text-[var(--color-accent)] tracking-widest uppercase mb-2">
              What I work with
            </p>
            <h2 className="font-display text-4xl font-light text-[var(--text-primary)]">Skills & Tools</h2>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((cat, i) => (
            <FadeIn key={cat.label} delay={i * 0.08}>
              <div className="border border-[var(--border-color)] p-6 hover:border-[var(--accent)] transition-colors duration-300 h-full">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-2 h-2 rounded-full" style={{ background: cat.accent }} />
                  <p className="font-mono text-xs tracking-widest uppercase text-[var(--text-muted)]">
                    {cat.label}
                  </p>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="font-body text-sm text-[var(--text-secondary)] flex items-center gap-2">
                      <span className="text-[var(--accent)] text-xs">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <FadeIn>
          <div className="mb-10">
            <p className="font-mono text-xs text-[var(--color-accent)] tracking-widest uppercase mb-2">
              My journey
            </p>
            <h2 className="font-display text-4xl font-light text-[var(--text-primary)]">Experience</h2>
          </div>
        </FadeIn>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[5.5rem] top-0 bottom-0 w-px bg-[var(--color-rule)] hidden md:block" />

          <div className="flex flex-col gap-0">
            {timeline.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="grid md:grid-cols-[6rem_1fr] gap-6 py-8 border-b border-[var(--color-rule)] last:border-0 group">
                  <div className="flex md:flex-col items-center gap-3 md:gap-0">
                    <span className="font-mono text-sm text-[var(--color-accent)] font-medium md:mb-3">
                      {item.year}
                    </span>
                    {/* Dot on timeline */}
                    <div className="hidden md:block w-2.5 h-2.5 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-cream)] relative ml-auto mr-[-5px] z-10 group-hover:bg-[var(--color-accent)] transition-colors duration-300" />
                  </div>
                  <div className="md:pl-8">
                    <h3 className="font-display text-xl font-light text-[var(--text-primary)]">{item.title}</h3>
                    <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5 mb-2 tracking-wide">{item.company}</p>
                    <p className="font-body text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fun Facts ── */}
      <section className="max-w-6xl mx-auto px-6 mb-16">
        <FadeIn>
          <div className="mb-10">
            <p className="font-mono text-xs text-[var(--color-accent)] tracking-widest uppercase mb-2">
              Beyond the code
            </p>
            <h2 className="font-display text-4xl font-light text-[var(--text-primary)]">A Few Things About Me</h2>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-2 gap-5">
          {funFacts.map((fact, i) => (
            <FadeIn key={i} delay={i * 0.09}>
              <div className="flex items-start gap-4 p-6 border border-[var(--color-rule)] hover:border-[var(--color-accent)] transition-colors duration-300 group">
                <div className="shrink-0 w-9 h-9 border border-[var(--color-rule)] flex items-center justify-center group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)] transition-all duration-300">
                  <fact.icon size={15} />
                </div>
                <p className="font-body text-sm text-[var(--text-secondary)] leading-relaxed mt-1">{fact.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  );
}