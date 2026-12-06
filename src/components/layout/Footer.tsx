import type { ReactNode } from 'react';
import { ArrowUp, Github, Globe, Heart, Linkedin, Mail } from 'lucide-react';
import { navSections, personalInfo } from '@/config';
import { formatYear, scrollToSection } from '@/lib/utils';

export function Footer() {
  const year = formatYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-foreground/[0.07] bg-background/60">
      <div className="pointer-events-none absolute -bottom-24 right-0 select-none font-display text-[28vw] font-bold leading-none text-foreground/[0.018]">
        {personalInfo.initials}.
      </div>

      <div className="container-wide relative py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('home');
              }}
              className="inline-flex items-center gap-3"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-foreground/10 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 font-display text-sm font-bold text-foreground">
                {personalInfo.initials}
              </span>
              <span>
                <span className="block font-display text-base font-semibold text-foreground">{personalInfo.name}</span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  {personalInfo.title}
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted">
              Designed with passion. Built with code. Focused on making the web feel a little more thoughtful.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <SocialIcon href={personalInfo.socials[0].url} label="GitHub profile">
                <Github size={15} />
              </SocialIcon>
              <SocialIcon href={personalInfo.socials[1].url} label="LinkedIn profile">
                <Linkedin size={15} />
              </SocialIcon>
              <SocialIcon href={personalInfo.socials[2].url} label="Portfolio website">
                <Globe size={15} />
              </SocialIcon>
              <SocialIcon href={`mailto:${personalInfo.email}`} label="Send an email">
                <Mail size={15} />
              </SocialIcon>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-muted">Navigate</h3>
            <ul className="mt-4 space-y-2.5">
              {navSections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(section.id);
                    }}
                    className="text-[13px] text-secondary transition-colors hover:text-foreground"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-muted">Elsewhere</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={personalInfo.socials[0].url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[13px] text-secondary transition-colors hover:text-foreground"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.socials[1].url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[13px] text-secondary transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[13px] text-secondary transition-colors hover:text-foreground"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="text-[13px] text-secondary transition-colors hover:text-foreground"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-glow mt-12" />

        <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-subtle">
            © {year} {personalInfo.name}. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-[11px] text-subtle">
            Designed with <Heart size={11} className="fill-rose-400/70 text-danger/70" /> and built with
            <span className="text-secondary">React + TypeScript</span>
          </p>

          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group inline-flex items-center gap-2 self-start rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-2 text-[11px] font-medium text-secondary transition-colors hover:border-violet-300/30 hover:text-foreground sm:self-auto"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp size={13} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-foreground/10 bg-foreground/[0.03] text-muted transition-all hover:border-violet-300/30 hover:bg-violet-400/10 hover:text-foreground"
    >
      {children}
    </a>
  );
}
