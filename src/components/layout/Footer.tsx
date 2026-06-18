import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { personal } from "../../data";

const socials = [
  { icon: Github, href: personal.github, label: "GitHub" },
  { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: personal.twitter, label: "Twitter" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-rule)] py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg text-[var(--color-ink-muted)]">
          CFN<span className="text-[var(--color-accent)]">.</span>
        </p>
        <p className="font-mono text-xs text-[var(--color-ink-muted)] text-center">
          Designed &amp; built by Chiamaka Faith Nwokolo · {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}