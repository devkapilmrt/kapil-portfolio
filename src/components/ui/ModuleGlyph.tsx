import type { LucideIcon } from 'lucide-react';
import {
  Bell,
  BookOpen,
  Boxes,
  Building2,
  CalendarCheck,
  CalendarDays,
  Clock,
  Contact,
  CreditCard,
  FileText,
  Folder,
  Globe,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Layers3,
  MessageSquare,
  MonitorPlay,
  NotebookPen,
  Radio,
  Receipt,
  ShieldCheck,
  UserPlus,
  UserRound,
  Users,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';

const glyphs: Record<string, LucideIcon> = {
  wallet: Wallet,
  graduation: GraduationCap,
  users: Users,
  book: BookOpen,
  building: Building2,
  receipt: Receipt,
  file: FileText,
  'credit-card': CreditCard,
  landmark: Landmark,
  'user-round': UserRound,
  'calendar-check': CalendarCheck,
  'heart-handshake': HeartHandshake,
  folder: Folder,
  clock: Clock,
  'user-plus': UserPlus,
  shield: ShieldCheck,
  contact: Contact,
  'monitor-play': MonitorPlay,
  notebook: NotebookPen,
  'calendar-days': CalendarDays,
  bell: Bell,
  boxes: Boxes,
  utensils: UtensilsCrossed,
  message: MessageSquare,
  radio: Radio,
  globe: Globe,
};

interface ModuleGlyphProps {
  icon: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function ModuleGlyph({ icon, size = 16, className, strokeWidth = 1.8 }: ModuleGlyphProps) {
  const Icon = glyphs[icon] ?? Layers3;
  return <Icon size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
