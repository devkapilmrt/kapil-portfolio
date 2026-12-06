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
  ArrowUpRight,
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
  Moon,
  Search,
  Send,
  Sun,
  UserRound,
  X,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  homeSections,
  personalInfo,
  primaryNavigation,
  routePaths,
} from '@/config';
import { useTheme } from '@/context/ThemeContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { cn, copyText, scrollToSection, scrollToTop } from '@/lib/utils';
import { EASE } from '@/animations/variants';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

type CommandGroup = 'Pages' | 'Sections' | 'Actions' | 'Links';

interface PaletteCommand {
  id: string;
  group: CommandGroup;
  label: string;
  hint: string;
  keywords: string;
  icon: ReactNode;
  run: () => void | Promise<void>;
  keepOpen?: boolean;
}

const GROUP_ORDER: CommandGroup[] = ['Pages', 'Sections', 'Actions', 'Links'];

const pageIcons: Record<string, ReactNode> = {
  home: <Home size={15} />,
  about: <UserRound size={15} />,
  experience: <BriefcaseBusiness size={15} />,
  projects: <FolderKanban size={15} />,
  contact: <Send size={15} />,
};

const sectionIcons: Record<string, ReactNode> = {
  about: <UserRound size={15} />,
  work: <FolderKanban size={15} />,
  experience: <BriefcaseBusiness size={15} />,
  skills: <Layers3 size={15} />,
  contact: <Send size={15} />,
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useFocusTrap(panelRef, open, onClose, inputRef);
  useLockBodyScroll(open);

  const goToSection = (id: string) => {
    onClose();

    if (location.pathname === routePaths.home) {
      if (!scrollToSection(id)) navigate(`/#${id}`);
      return;
    }

    navigate(`/#${id}`);
  };

  const commands = useMemo<PaletteCommand[]>(() => {
    const pages = primaryNavigation.map<PaletteCommand>((page) => ({
      id: `page-${page.id}`,
      group: 'Pages',
      label: page.label,
      hint: page.path,
      keywords: `page route navigate ${page.label}`,
      icon: pageIcons[page.id] ?? <Globe size={15} />,
      run: () => {
        navigate(page.path);
        onClose();
      },
    }));

    const sections = homeSections.map<PaletteCommand>((section) => ({
      id: `section-${section.id}`,
      group: 'Sections',
      label: section.label,
      hint: section.hint,
      keywords: `home section jump ${section.label} ${section.hint}`,
      icon: sectionIcons[section.id] ?? <Layers3 size={15} />,
      run: () => goToSection(section.id),
    }));

    const actions: PaletteCommand[] = [
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
        hint: 'Appearance',
        keywords: 'theme appearance light dark toggle',
        icon: theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />,
        keepOpen: true,
        run: () => {
          const next = theme === 'dark' ? 'light' : 'dark';
          setTheme(next);
          setFeedback(`Theme switched to ${next}.`);
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: personalInfo.email,
        keywords: 'email mail contact copy clipboard',
        icon: <Mail size={15} />,
        keepOpen: true,
        run: async () => {
          const copied = await copyText(personalInfo.email);
          setFeedback(copied ? 'Email copied to clipboard.' : 'Could not copy the email address.');
        },
      },
      {
        id: 'resume',
        group: 'Actions',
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
        id: 'top',
        group: 'Actions',
        label: 'Back to top',
        hint: 'Scroll',
        keywords: 'top scroll up',
        icon: <ArrowUp size={15} />,
        run: () => {
          scrollToTop();
          onClose();
        },
      },
    ];

    const links = personalInfo.socials.map<PaletteCommand>((social) => ({
      id: `link-${social.id}`,
      group: 'Links',
      label: social.label,
      hint: social.handle,
      keywords: `external social link ${social.label}`,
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
    }));

    return [...pages, ...sections, ...actions, ...links];
  }, [location.pathname, navigate, onClose, setTheme, theme]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;

    return commands.filter((command) =>
      `${command.label} ${command.hint} ${command.keywords}`.toLowerCase().includes(normalized),
    );
  }, [commands, query]);

  const grouped = useMemo(
    () =>
      GROUP_ORDER.map((group) => ({
        group,
        items: filtered.filter((command) => command.group === group),
      })).filter((group) => group.items.length > 0),
    [filtered],
  );

  useEffect(() => {
    if (!open) return;

    setQuery('');
    setActiveIndex(0);
    setFeedback('');
    optionRefs.current = [];
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const execute = (command: PaletteCommand) => {
    void command.run();

    if (!command.keepOpen) {
      onClose();
    }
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

    if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    }

    if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(Math.max(0, filtered.length - 1));
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const command = filtered[activeIndex];
      if (command) execute(command);
    }
  };

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[150] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close command menu"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-overlay/60 backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            tabIndex={-1}
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line/12 bg-surface/95 shadow-card backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line/10 px-4 py-3.5">
              <Search size={16} className="shrink-0 text-accent" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search pages, sections, links…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-list"
                aria-autocomplete="list"
                aria-activedescendant={
                  filtered[activeIndex] ? `command-option-${filtered[activeIndex].id}` : undefined
                }
                className="h-7 w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line/12 text-muted transition-colors hover:bg-foreground/[0.04] hover:text-foreground"
              >
                <X size={13} />
              </button>
            </div>

            <div
              id="command-list"
              role="listbox"
              aria-label="Commands"
              className="hide-scrollbar max-h-[min(420px,56vh)] overflow-y-auto p-2"
            >
              {filtered.length ? (
                grouped.map((group) => (
                  <div key={group.group} role="presentation">
                    <div className="px-3 pb-1.5 pt-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                      {group.group}
                    </div>

                    {group.items.map((command) => {
                      flatIndex += 1;
                      const index = flatIndex;
                      const selected = index === activeIndex;

                      return (
                        <button
                          key={command.id}
                          ref={(element) => {
                            optionRefs.current[index] = element;
                          }}
                          id={`command-option-${command.id}`}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          tabIndex={-1}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => execute(command)}
                          className={cn(
                            'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                            selected ? 'bg-foreground/[0.07]' : 'hover:bg-foreground/[0.035]',
                          )}
                        >
                          <span
                            className={cn(
                              'grid h-8 w-8 shrink-0 place-items-center rounded-md border transition-colors',
                              selected
                                ? 'border-accent/30 bg-accent/[0.08] text-accent'
                                : 'border-line/10 bg-foreground/[0.02] text-muted',
                            )}
                          >
                            {command.icon}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] font-medium text-foreground">
                              {command.label}
                            </span>
                          </span>
                          <span className="flex max-w-[42%] shrink-0 items-center gap-1.5 truncate font-mono text-[9.5px] text-subtle">
                            {command.hint}
                            {command.group === 'Links' ? <ArrowUpRight size={10} /> : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              ) : (
                <div className="px-4 py-12 text-center">
                  <p className="text-sm text-secondary">No commands found.</p>
                  <p className="mt-1 text-xs text-muted">Try “projects”, “resume” or “GitHub”.</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line/10 px-4 py-2.5">
              <span className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-subtle">
                {feedback || `${filtered.length} commands`}
              </span>
              <div className="flex shrink-0 items-center gap-3 font-mono text-[8.5px] uppercase tracking-[0.12em] text-subtle">
                <span className="hidden sm:inline">↑↓ navigate</span>
                <span className="hidden sm:inline">↵ select</span>
                <span>esc close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
