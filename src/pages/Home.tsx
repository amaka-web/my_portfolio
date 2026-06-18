import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTypewriter } from "../hooks/useTypewriter";
import Button from "@/components/ui/Button";
import { Card, CardContent, CardDescription } from "@/components/ui/Card";
import { Container, Section } from "@/components/ui/Container";
import FadeIn from "@/components/layout/FadeIn";
import { personal, projects, skills } from "@/data";

const roles = [
  "Frontend Engineer",
  "React Specialist",
  "UI Craftsperson",
  "TypeScript Advocate",
  "Design System Builder",
];

const marqueeItems = [
  "React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion",
  "Vue.js", "Figma", "Vite", "Accessibility",
];

function Marquee() {
  const repeated = [...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div className="relative overflow-hidden py-3 md:py-4 border-y border-[var(--border-color)] my-12 md:my-16">
      <motion.div
        className="flex gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-33.33%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-10 shrink-0">
            <span className="font-display text-2xl font-light text-[var(--text-secondary)] italic">
              {item}
            </span>
            <span className="text-[var(--accent)] text-lg">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function StatCard({
  value,
  label,
  delay,
}: {
  value: string | number;
  label: string;
  delay: number;
}) {
  return (
    <FadeIn delay={delay}>
      <div className="border border-[var(--border-color)] p-4 md:p-5 hover:border-[var(--accent)] transition-colors duration-300 group">
        <p className="font-display text-4xl md:text-5xl font-light text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-300">
          {value}
        </p>
        <p className="font-mono text-xs text-[var(--text-muted)] mt-2 tracking-widest uppercase">
          {label}
        </p>
      </div>
    </FadeIn>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const typed = useTypewriter(roles, 75, 2200);

  const featured = projects.filter((p) => p.featured);

  return (
    <main className="min-h-screen">
      {/* ── Hero ── */}
      <Section spacing="md" className="pt-16 md:pt-20">
        <Container>
          <Card>
            <CardContent className="p-6 md:p-10">
              <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left — name + role */}
          <div className="md:col-span-7">
            <motion.p
              className="font-mono text-xs text-[var(--accent)] tracking-[0.25em] uppercase mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Available for work · {personal.location}
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                className="font-display font-light text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] text-[var(--color-ink)]"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                Chiamaka
                <br />
                <span className="text-[var(--accent)] italic">Faith</span>
                <br />
                Nwokolo
              </motion.h1>
            </div>

            {/* Typewriter role */}
            <motion.div
              className="mt-8 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <span className="w-8 h-px bg-[var(--accent)]" />
              <span className="font-mono text-sm text-[var(--text-secondary)]">
                {typed}
                <span className="animate-pulse text-[var(--accent)]">|</span>
              </span>
            </motion.div>
          </div>

          {/* Right — profile image + tagline + CTA */}
          <motion.div
            className="md:col-span-5 flex flex-col gap-5 md:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {/* Profile Image */}
            <motion.div
              className="relative w-48 h-48 mx-auto md:mx-0 rounded-lg overflow-hidden shadow-2xl group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Vibrant gradient background behind image */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#6a6a6a] via-[#8a8a8a] to-[#9a9a9a] opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
              
              <img
                src={personal.profileImage}
                alt="Chiamaka Faith Nwokolo"
                className="w-full h-full object-cover filter brightness-105 contrast-110 group-hover:brightness-125 transition-all duration-300"
              />
              
              {/* Decorative border frame */}
              <div className="absolute inset-0 border-2 border-[#7a7a7a]/30 group-hover:border-[#7a7a7a]/60 transition-colors duration-300 pointer-events-none" />
            </motion.div>

            <p className="font-body text-[var(--text-secondary)] leading-relaxed text-sm border-l-2 border-[var(--accent)] pl-4">
              {personal.tagline}
            </p>

            <div className="flex flex-col gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#7a7a7a] text-white font-body text-sm hover:shadow-lg hover:scale-105 transition-all duration-300 group rounded-md hover:bg-[#6a6a6a]"
              >
                View My Work
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#7a7a7a] text-[#7a7a7a] font-body text-sm hover:bg-[#7a7a7a]/5 transition-all duration-300 rounded-md"
              >
                Get In Touch
              </Link>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-4 pt-2">
              {[
                { icon: Github, href: personal.github },
                { icon: Linkedin, href: personal.linkedin },
                { icon: Twitter, href: personal.twitter },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
            </div>
            </CardContent>
          </Card>
        </Container>
      </Section>

      {/* ── Marquee ── */}
      <Marquee />

      {/* ── CTA Banner ── */}
      <Section spacing="md">
        <Container>
          <FadeIn>
            <Card className="border-[var(--border-color)]">
              <div className="relative overflow-hidden p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <div
                  className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-5"
                  style={{ background: "var(--accent)", transform: "translate(30%, -30%)" }}
                />
                <div className="relative z-10">
                  <h2 className="font-display text-3xl md:text-4xl font-light text-[var(--text-primary)]">
                    Let's build something
                    <br />
                    <span className="text-[var(--accent)] italic">remarkable.</span>
                  </h2>
                  <p className="font-body text-sm text-[var(--text-muted)] mt-3">
                    Open to full-time roles, contracts, and collaborations.
                  </p>
                </div>
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => navigate("/contact")}
                  className="shrink-0 relative z-10 gap-2"
                >
                  Start a Conversation
                  <ArrowRight size={14} />
                </Button>
              </div>
            </Card>
          </FadeIn>
        </Container>
      </Section>
    </main>
  );
}