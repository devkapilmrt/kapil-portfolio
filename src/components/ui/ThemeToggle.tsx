import { Moon, Sun } from 'lucide-react';
import { themeConfig } from '@/config/theme.config';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={themeConfig.toggleLabel[theme]}
      aria-pressed={isDark}
      title={themeConfig.toggleLabel[theme]}
      className={cn(
        'group grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line/10 bg-foreground/[0.035] text-muted transition-colors duration-300 hover:border-line/20 hover:bg-foreground/[0.06] hover:text-foreground',
        className,
      )}
    >
      {isDark ? (
        <Sun size={15} className="transition-transform duration-500 group-hover:rotate-45" />
      ) : (
        <Moon size={15} className="transition-transform duration-500 group-hover:-rotate-12" />
      )}
    </button>
  );
}
