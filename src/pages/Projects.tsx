import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import Button from "../components/ui/Button";
import { Card, CardContent, CardDescription } from "../components/ui/Card";
import { Container, Section } from "../components/ui/Container";
import FadeIn from "../components/layout/FadeIn";
import { projects } from "../data";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

const projectIcons: Record<string, string> = {
  "design-system": "◈",
  finance: "◉",
  agency: "◐",
  booking: "◑",
};

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <main className="pt-28 min-h-screen">
      {/* ── Header ── */}
      <Section spacing="lg">
        <Container>
          <Card>
            <CardContent className="p-6 md:p-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <CardDescription>Things I've built</CardDescription>
              </motion.div>
              <div className="overflow-hidden">
                <motion.h1
                  className="font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95] text-[var(--color-ink)] mt-4"
                  initial={{ y: 70, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  Selected <span className="text-[var(--color-accent)] italic">Work</span>
                </motion.h1>
              </div>
              <motion.p
                className="font-body text-[var(--color-ink-light)] mt-6 max-w-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
              >
                A curated selection of projects spanning design systems, dashboards, marketing sites, and full-stack applications.
              </motion.p>
              <motion.div
                className="rule mt-8"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </CardContent>
          </Card>
        </Container>
      </Section>

      {/* ── Filter ── */}
      <Section variant="transparent">
        <Container>
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={active === cat ? "default" : "secondary"}
                size="sm"
                className="px-4 py-2 font-mono text-xs"
                onClick={() => setActive(cat)}
              >
                {cat}
              </Button>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* ── Projects Grid ── */}
      <Section spacing="xl">
        <Container>
          <Card>
            <CardContent className="p-6 md:p-8">
              <AnimatePresence mode="popLayout">
                <div className="grid md:grid-cols-2 gap-6">
                  {filtered.map((project, i) => (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="group border border-[var(--color-rule)] hover:border-[var(--color-accent)] transition-all duration-400 relative overflow-hidden"
                    >
                {/* Color header strip */}
                <div
                  className="h-1 w-full transition-all duration-400 group-hover:h-1.5"
                  style={{ background: project.color }}
                />

                <div className="p-8">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-display text-3xl leading-none"
                        style={{ color: project.color }}
                      >
                        {projectIcons[project.image] || "◇"}
                      </span>
                      <div>
                        <p className="font-mono text-xs text-[var(--color-ink-muted)] tracking-widest uppercase">
                          {project.category}
                        </p>
                        <p className="font-mono text-xs text-[var(--color-ink-muted)]">
                          {project.year}
                        </p>
                      </div>
                    </div>
                    {project.featured && (
                      <span className="font-mono text-[10px] px-2 py-0.5 border border-[var(--color-accent)] text-[var(--color-accent)] tracking-widest uppercase">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="font-display text-2xl md:text-3xl font-light text-[var(--color-ink)] mb-3 group-hover:text-[var(--color-accent)] transition-colors duration-300">
                    {project.title}
                  </h2>

                  {/* Description */}
                  <p className="font-body text-sm text-[var(--color-ink-light)] leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-2.5 py-1 bg-[var(--color-cream-dark)] text-[var(--color-ink-muted)] border border-[var(--color-rule)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--color-rule)]">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[var(--color-accent)]/90"
                    >
                      <ExternalLink size={13} />
                      Live
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--color-rule)] bg-[var(--color-cream)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-cream)]/90"
                    >
                      <Github size={13} />
                      Code
                    </a>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 rounded-md border border-[var(--color-rule)] bg-[var(--color-cream)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-cream)]/90"
                    >
                      View
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
                </div>
              </AnimatePresence>
            </CardContent>
          </Card>
        </Container>
      </Section>

      {/* ── Collab CTA ── */}
      <Section spacing="lg">
        <Container>
          <FadeIn>
            <Card className="bg-[var(--color-cream-dark)]">
              <CardContent className="p-8 flex flex-col md:flex-row items-center gap-6 justify-between">
                <div>
                  <p className="font-display text-2xl font-light text-[var(--color-ink)]">
                    Have a project in mind?
                  </p>
                  <p className="font-body text-sm text-[var(--color-ink-muted)] mt-1">
                    I'm open to exciting work — let's create something together.
                  </p>
                </div>
                <Button
                  variant="default"
                  size="lg"
                  className="shrink-0 gap-2"
                  onClick={() => window.location.href = "/contact"}
                >
                  Let's Talk <ArrowUpRight size={14} />
                </Button>
              </CardContent>
            </Card>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}