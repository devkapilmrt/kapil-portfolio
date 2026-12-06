import type { ReactNode } from 'react';
import { ArrowUp, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo, primaryNavigation } from '@/config';
import { formatYear, scrollToTop } from '@/lib/utils';

export function Footer() {
  const year = formatYear();

  return (
    <footer className="relative z-10 border-t border-line/10 bg-background/40">
      <div className="container-wide py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3" aria-label={`${personalInfo.name} — home`}>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-line/12 font-display text-[12px] text-foreground">
                {personalInfo.initials}
              </span>
              <span>
                <span className="block font-display text-base font-medium text-foreground">{personalInfo.name}</span>
                <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.18em] text-subtle">
                  {personalInfo.title}
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted">
              Frontend development for enterprise ERP and web applications — with a focus on clear interfaces,
              reusable components and reliable data flow.
            </p>

            <div className="mt-6 flex items-center gap-2">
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
            <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">Pages</h2>
            <ul className="mt-4 space-y-2.5">
              {primaryNavigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[13px] text-secondary transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">Elsewhere</h2>
            <ul className="mt-4 space-y-2.5">
              {personalInfo.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-secondary transition-colors hover:text-foreground"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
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

        <div className="mt-12 h-px w-full bg-line/10" aria-hidden="true" />

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-[11px] text-subtle">
              © {year} {personalInfo.name}. All rights reserved.
            </p>
            <span className="hidden h-3 w-px bg-line/15 sm:block" aria-hidden="true" />
            <p className="text-[11px] text-subtle">Built with React, TypeScript &amp; Tailwind CSS.</p>
          </div>

          <div className="flex items-center gap-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
              {personalInfo.location} · IST
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 rounded-full border border-line/12 px-3.5 py-2 text-[11px] font-medium text-secondary transition-colors hover:border-line/25 hover:text-foreground"
              aria-label="Back to top"
            >
              Back to top
              <ArrowUp size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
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
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-line/12 text-muted transition-colors hover:border-line/25 hover:bg-foreground/[0.04] hover:text-foreground"
    >
      {children}
    </a>
  );
}
