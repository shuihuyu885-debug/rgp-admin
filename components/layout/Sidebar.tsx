'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Gamepad2, Library, Boxes, Settings2,
  LayoutTemplate, FolderOpen, Globe, Users, Settings,
  MessageSquare, ChevronDown, ChevronLeft, Zap,
  PanelLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/store/sidebar.store';
import { APP_NAME, APP_VERSION } from '@/lib/constants';
import { useState } from 'react';
import { FeedbackModal } from '@/components/feedback/FeedbackModal';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, Gamepad2, Library, Boxes, Settings2,
  LayoutTemplate, FolderOpen, Globe, Users, Settings,
};

interface NavItem {
  id: string;
  label: string;
  href?: string;
  icon: string;
  badge?: string | number;
  children?: NavItem[];
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  {
    id: 'games', label: 'Games', icon: 'Gamepad2',
    children: [
      { id: 'repository', label: 'Repository', href: '/games/repository', icon: 'Library' },
      { id: 'providers', label: 'Providers', href: '/games/providers', icon: 'Boxes' },
    ],
  },
  { id: 'configurations', label: 'Configurations', href: '/configurations', icon: 'Settings2' },
  { id: 'layout-feeds', label: 'Layout Feeds', href: '/layout-feeds', icon: 'LayoutTemplate' },
  { id: 'resources', label: 'Resources', href: '/resources', icon: 'FolderOpen' },
  { id: 'websites', label: 'Websites', href: '/websites', icon: 'Globe' },
  { id: 'users', label: 'User Management', href: '/users', icon: 'Users' },
];

function NavItemComponent({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const pathname = usePathname();
  const { expandedGroups, toggleGroup } = useSidebarStore();
  const Icon = ICON_MAP[item.icon];

  if (item.children) {
    const isExpanded = expandedGroups.includes(item.id);
    const isChildActive = item.children.some((c) => c.href && pathname.startsWith(c.href));

    return (
      <div>
        <button
          onClick={() => toggleGroup(item.id)}
          className={cn(
            'flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            'hover:bg-[rgb(var(--surface-elevated))] hover:text-[rgb(var(--text-primary))]',
            isChildActive ? 'text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-secondary))]',
            collapsed && 'justify-center px-2'
          )}
        >
          {Icon && <Icon className={cn('shrink-0', collapsed ? 'w-5 h-5' : 'w-4 h-4 mr-3')} />}
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isExpanded && 'rotate-180')} />
            </>
          )}
        </button>

        <AnimatePresence initial={false}>
          {isExpanded && !collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="ml-4 mt-0.5 border-l border-[rgb(var(--border-color))] pl-3 space-y-0.5 pb-1">
                {item.children.map((child) => (
                  <NavItemComponent key={child.id} item={child} collapsed={false} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (!item.href) return null;
  const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
  const ChildIcon = ICON_MAP[item.icon];

  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all',
        'hover:bg-[rgb(var(--surface-elevated))]',
        isActive
          ? 'bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))] font-semibold'
          : 'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]',
        collapsed && 'justify-center px-2'
      )}
      title={collapsed ? item.label : undefined}
    >
      {ChildIcon && (
        <ChildIcon className={cn(
          'shrink-0',
          collapsed ? 'w-5 h-5' : 'w-4 h-4 mr-3',
          isActive ? 'text-[rgb(var(--accent))]' : ''
        )} />
      )}
      {!collapsed && <span>{item.label}</span>}
      {!collapsed && item.badge && (
        <span className="ml-auto text-xs bg-[rgb(var(--accent))] text-white rounded-full px-1.5 py-0.5 leading-none">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function Sidebar() {
  const { isCollapsed, toggle } = useSidebarStore();
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  return (
    <>
      <motion.aside
        animate={{ width: isCollapsed ? 60 : 240 }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        className="fixed left-0 top-0 bottom-0 z-40 flex flex-col bg-[rgb(var(--surface))] border-r border-[rgb(var(--border-color))] overflow-hidden"
      >
        {/* Logo area */}
        <div className={cn('flex items-center h-14 px-4 border-b border-[rgb(var(--border-color))]', isCollapsed && 'justify-center px-2')}>
          {isCollapsed ? (
            <button
              onClick={toggle}
              className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center hover:opacity-80 transition-opacity"
              title="Expand sidebar"
            >
              <Zap className="w-4 h-4 text-white" />
            </button>
          ) : (
            <>
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div className="overflow-hidden">
                  <div className="text-sm font-semibold text-[rgb(var(--text-primary))] whitespace-nowrap">{APP_NAME}</div>
                  <div className="text-[10px] text-[rgb(var(--text-muted))] whitespace-nowrap">v{APP_VERSION}</div>
                </div>
              </div>
              <button
                onClick={toggle}
                className="ml-auto p-1 rounded-md hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))] transition-colors"
                title="Collapse sidebar"
              >
                <PanelLeft className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <NavItemComponent key={item.id} item={item} collapsed={isCollapsed} />
          ))}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-[rgb(var(--border-color))] px-2 py-3 space-y-0.5">
          <Link
            href="/settings"
            className={cn(
              'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--surface-elevated))]',
              isCollapsed && 'justify-center px-2'
            )}
            title={isCollapsed ? 'Settings' : undefined}
          >
            <Settings className={cn('shrink-0', isCollapsed ? 'w-5 h-5' : 'w-4 h-4 mr-3')} />
            {!isCollapsed && <span>Settings</span>}
          </Link>

          <button
            onClick={() => setFeedbackOpen(true)}
            className={cn(
              'flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--surface-elevated))]',
              isCollapsed && 'justify-center px-2'
            )}
            title={isCollapsed ? 'Send Feedback' : undefined}
          >
            <MessageSquare className={cn('shrink-0', isCollapsed ? 'w-5 h-5' : 'w-4 h-4 mr-3')} />
            {!isCollapsed && <span>Send Feedback</span>}
          </button>

          {isCollapsed && (
            <button
              onClick={toggle}
              className="flex items-center justify-center w-full px-2 py-2 rounded-lg text-sm transition-colors text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))]"
              title="Expand sidebar"
            >
              <ChevronLeft className="w-4 h-4 rotate-180" />
            </button>
          )}
        </div>
      </motion.aside>

      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </>
  );
}
