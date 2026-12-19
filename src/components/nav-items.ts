import { BookOpenIcon, CalendarCheckIcon, ChartColumnIcon, PencilLineIcon, SettingsIcon, type LucideIcon } from 'lucide-react';

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Learn', icon: BookOpenIcon },
  { href: '/today', label: 'Plan', icon: CalendarCheckIcon },
  { href: '/practice', label: 'Practice', icon: PencilLineIcon },
  { href: '/stats', label: 'Stats', icon: ChartColumnIcon },
  { href: '/more', label: 'More', icon: SettingsIcon },
];

/** Learn is also active on /learn/* lesson pages. */
export function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/' || pathname.startsWith('/learn');
  if (href === '/practice' && pathname === '/graph') return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}
