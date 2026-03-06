'use client';

import { usePathname } from 'next/navigation';
import { Search, Bell, Moon, Sun, ChevronRight, User, LogOut, Settings } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useSidebarStore } from '@/store/sidebar.store';
import { useCommandPaletteStore } from '@/store/commandPalette.store';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

function getBreadcrumbs(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);
  const crumbs: { label: string; href: string }[] = [];

  const labelMap: Record<string, string> = {
    dashboard: 'Dashboard',
    games: 'Games',
    repository: 'Repository',
    providers: 'Providers',
    configurations: 'Configurations',
    'layout-feeds': 'Layout Feeds',
    resources: 'Resources',
    websites: 'Websites',
    users: 'User Management',
    settings: 'Settings',
    new: 'New Game',
    edit: 'Edit',
  };

  let href = '';
  segments.forEach((seg) => {
    href += `/${seg}`;
    const label = labelMap[seg] ?? (seg.length === 3 ? `#${seg}` : seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()));
    crumbs.push({ label, href });
  });

  return crumbs;
}

export function TopBar() {
  const pathname = usePathname();
  const { isCollapsed } = useSidebarStore();
  const { open: openCommandPalette } = useCommandPaletteStore();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const crumbs = getBreadcrumbs(pathname);

  return (
    <header
      className={cn(
        'fixed top-0 right-0 h-14 z-30 flex items-center px-4 gap-3',
        'bg-[rgb(var(--surface))]/95 backdrop-blur-md border-b border-[rgb(var(--border-color))]',
        'transition-all duration-[220ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
      )}
      style={{ left: isCollapsed ? 60 : 240 }}
    >
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1 flex-1 min-w-0">
        {crumbs.map((crumb, i) => (
          <div key={crumb.href} className="flex items-center gap-1 min-w-0">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-[rgb(var(--text-muted))] shrink-0" />}
            {i === crumbs.length - 1 ? (
              <span className="text-sm font-semibold text-[rgb(var(--text-primary))] truncate">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="text-sm text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors truncate">
                {crumb.label}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* Right side actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Search / Command Palette trigger */}
        <button
          onClick={openCommandPalette}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm',
            'bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
            'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]',
            'transition-colors w-48 text-left'
          )}
        >
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="flex-1 text-xs">Search...</span>
          <kbd className="text-[10px] px-1 py-0.5 bg-[rgb(var(--border-color))] rounded text-[rgb(var(--text-muted))] font-mono">⌘K</kbd>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[rgb(var(--accent-rose))] rounded-full" />
          </button>
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-10 z-20 w-80 bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl shadow-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-[rgb(var(--border-color))]">
                  <span className="text-sm font-semibold text-[rgb(var(--text-primary))]">Notifications</span>
                </div>
                <div className="divide-y divide-[rgb(var(--border-color))]">
                  {[
                    { title: 'Gates of Olympus published', time: '5m ago', dot: 'bg-emerald-400' },
                    { title: 'Wild Fortune config updated', time: '1h ago', dot: 'bg-blue-400' },
                    { title: 'Royal Vegas deployed', time: '3h ago', dot: 'bg-violet-400' },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-[rgb(var(--surface-elevated))] transition-colors cursor-pointer">
                      <span className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', n.dot)} />
                      <div>
                        <p className="text-sm text-[rgb(var(--text-primary))]">{n.title}</p>
                        <p className="text-xs text-[rgb(var(--text-muted))]">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Theme toggle */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        )}

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-[rgb(var(--surface-elevated))] transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-semibold">
              AT
            </div>
          </button>
          {userMenuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
              <div className="absolute right-0 top-10 z-20 w-56 bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl shadow-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-[rgb(var(--border-color))]">
                  <p className="text-sm font-semibold text-[rgb(var(--text-primary))]">Alex Thompson</p>
                  <p className="text-xs text-[rgb(var(--text-muted))]">superadmin@rgp.io</p>
                </div>
                <div className="p-1">
                  <Link href="/settings" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors" onClick={() => setUserMenuOpen(false)}>
                    <Settings className="w-4 h-4" /> Settings
                  </Link>
                  <button className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm text-[rgb(var(--accent-rose))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
                    <LogOut className="w-4 h-4" /> Sign out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
