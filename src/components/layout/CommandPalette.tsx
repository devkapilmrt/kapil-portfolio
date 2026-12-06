import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  BriefcaseBusiness,
  Building2,
  FileDown,
  FolderKanban,
  Github,
  Globe,
  Home,
  Layers3,
  Linkedin,
  Mail,
  Search,
  Send,
  UserRound,
  X,
} from 'lucide-react';
import { navSections, personalInfo } from '@/config';
import { copyText, scrollToSection } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteCommand {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  icon: ReactNode;
  run: () => void | Promise<void>;
}

const sectionIcons: Record<string, ReactNode> = {
  home: <Home size={15} />,
  about: <UserRound size={15} />,
  tsm: <Building2 size={15} />,
  skills: <Layers3 size={15} />,
  experience: <BriefcaseBusiness size={15} />,
  projects: <FolderKanban size={15} />,
  contact: <Send size={15} />,
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<PaletteCommand[]>(() => {
    const navigation: PaletteCommand[] = navSections.map((section) => ({
      id: `go-${section.id}`,
      label: section.label,
      hint: 'Section',
      keywords: `navigate jump ${section.label}`,
      icon: sectionIcons[section.id],
      run: () => {
        scrollToSection(section.id);
        onClose();
      },
    }));

    return [
      ...navigation,
      {
        id: 'resume',
        label: 'Download resume',
        hint: 'PDF',
        keywords: 'cv resume download pdf',
        icon: <FileDown size={15} />,
        run: () => {
          window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'email',
        label: 'Copy email address',
        hint: personalInfo.email,
        keywords: 'email mail contact copy',
        icon: <Mail size={15} />,
        run: async () => {
          const copied = await copyText(personalInfo.email);
          setFeedback(copied ? 'Email copied to clipboard' : 'Could not copy the email address');
        },
      },
      ...personalInfo.socials.map<PaletteCommand>((social) => ({
        id: social.id,
        label: social.label,
        hint: social.handle,
        keywords: `social link ${social.label}`,
        icon:
          social.id === 'github' ? (
            <Github size={15} />
          ) : social.id === 'linkedin' ? (
            <Linkedin size={15} />
          ) : (
            <Globe size={15} />
          ),
        run: () => {
          window.open(social.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
      {
        id: 'top',
        label: 'Back to top',
        hint: 'Home',
        keywords: 'top scroll up',
        icon: <ArrowUp size={15} />,
        run: () => {
          scrollToSection('home');
          onClose();
        },
      },
    ];
  }, [onClose]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;

    return commands.filter((command) =>
      `${command.label} ${command.hint} ${command.keywords}`.toLowerCase().includes(normalized),
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;

    setQuery('');
    setActiveIndex(0);
    setFeedback('');

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const execute = (command: PaletteCommand) => {
    void command.run();
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(0, filtered.length - 1)));
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const command = filtered[activeIndex];
      if (command) execute(command);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[150] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close command menu"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-overlay/65 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong relative w-full max-w-xl overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-foreground/10 px-4 py-3.5">
              <Search size={17} className="shrink-0 text-accent" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to a section, link or action…"
                aria-label="Search commands"
                className="h-7 w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-foreground/10 text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                <X size={13} />
              </button>
            </div>

            <div className="hide-scrollbar max-h-[min(360px,50vh)] overflow-y-auto p-2" role="listbox" aria-label="Commands">
              {filtered.length ? (
                filtered.map((command, index) => (
                  <button
                    key={command.id}
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => execute(command)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                      index === activeIndex ? 'bg-foreground/[0.075]' : 'hover:bg-foreground/[0.04]',
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg border',
                        index === activeIndex
                          ? 'border-violet-400/30 bg-violet-400/10 text-accent-soft'
                          : 'border-foreground/10 bg-foreground/[0.03] text-secondary',
                      )}
                    >
                      {command.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-foreground">{command.label}</span>
                    </span>
                    <span className="max-w-[42%] truncate font-mono text-[10px] text-muted">{command.hint}</span>
                  </button>
                ))
              ) : (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm text-secondary">No commands found.</p>
                  <p className="mt-1 text-xs text-muted">Try “projects”, “resume” or “GitHub”.</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-foreground/10 px-4 py-2.5">
              <span className="font-mono text-[10px] text-muted">
                {feedback || `${filtered.length} commands`}
              </span>
              <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                <span className="hidden sm:inline">â†‘â†“ navigate</span>
                <span className="hidden sm:inline">â†µ select</span>
                <span>esc close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
