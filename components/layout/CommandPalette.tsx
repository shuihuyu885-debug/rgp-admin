'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, LayoutDashboard, Library, Boxes, Settings2,
  LayoutTemplate, FolderOpen, Globe, Users, Settings,
  Plus, Upload, MessageSquare, ArrowRight,
} from 'lucide-react';
import { useCommandPaletteStore } from '@/store/commandPalette.store';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { MOCK_GAMES } from '@/data/games.data';

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  action: () => void;
  group: string;
  keywords?: string[];
}

export function CommandPalette() {
  const { isOpen, close } = useCommandPaletteStore();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const navigate = useCallback((href: string) => {
    router.push(href);
    close();
    setQuery('');
  }, [router, close]);

  const ALL_COMMANDS: CommandItem[] = [
    { id: 'nav-dashboard', label: 'Dashboard', description: 'Platform overview', icon: <LayoutDashboard className="w-4 h-4" />, action: () => navigate('/dashboard'), group: 'Navigate' },
    { id: 'nav-games', label: 'Games Repository', description: 'Browse all games', icon: <Library className="w-4 h-4" />, action: () => navigate('/games/repository'), group: 'Navigate' },
    { id: 'nav-providers', label: 'Game Providers', description: 'Provider configuration', icon: <Boxes className="w-4 h-4" />, action: () => navigate('/games/providers'), group: 'Navigate' },
    { id: 'nav-configs', label: 'Configurations', description: 'Game configurations', icon: <Settings2 className="w-4 h-4" />, action: () => navigate('/configurations'), group: 'Navigate' },
    { id: 'nav-feeds', label: 'Layout Feeds', icon: <LayoutTemplate className="w-4 h-4" />, action: () => navigate('/layout-feeds'), group: 'Navigate' },
    { id: 'nav-resources', label: 'Resources', description: 'Media library', icon: <FolderOpen className="w-4 h-4" />, action: () => navigate('/resources'), group: 'Navigate' },
    { id: 'nav-websites', label: 'Websites', description: 'Operator websites', icon: <Globe className="w-4 h-4" />, action: () => navigate('/websites'), group: 'Navigate' },
    { id: 'nav-users', label: 'User Management', description: 'Roles & permissions', icon: <Users className="w-4 h-4" />, action: () => navigate('/users'), group: 'Navigate' },
    { id: 'nav-settings', label: 'Settings', icon: <Settings className="w-4 h-4" />, action: () => navigate('/settings'), group: 'Navigate' },
    { id: 'act-new-game', label: 'Create New Game', description: 'Add a game to the repository', icon: <Plus className="w-4 h-4 text-[rgb(var(--accent))]" />, action: () => navigate('/games/repository/new'), group: 'Actions', keywords: ['add', 'create', 'game', 'new'] },
    { id: 'act-upload', label: 'Upload Resource', description: 'Upload to media library', icon: <Upload className="w-4 h-4 text-emerald-400" />, action: () => navigate('/resources'), group: 'Actions', keywords: ['upload', 'media', 'file', 'asset'] },
    { id: 'act-feedback', label: 'Send Feedback', icon: <MessageSquare className="w-4 h-4 text-violet-400" />, action: () => { close(); }, group: 'Actions', keywords: ['feedback', 'bug', 'report'] },
    ...MOCK_GAMES.slice(0, 10).map((g) => ({
      id: `game-${g.id}`,
      label: g.metadata.title,
      description: `${g.provider} · ${g.category}`,
      icon: <div className="w-5 h-5 rounded bg-[rgb(var(--surface-elevated))] overflow-hidden"><img src={g.thumbnail} alt="" className="w-full h-full object-cover" /></div>,
      action: () => navigate(`/games/repository/${g.id}`),
      group: 'Games',
      keywords: [g.metadata.title.toLowerCase(), g.provider.toLowerCase(), g.category],
    })),
  ];

  const filtered = query
    ? ALL_COMMANDS.filter((c) => {
        const q = query.toLowerCase();
        return (
          c.label.toLowerCase().includes(q) ||
          c.description?.toLowerCase().includes(q) ||
          c.keywords?.some((k) => k.includes(q))
        );
      })
    : ALL_COMMANDS;

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        useCommandPaletteStore.getState().toggle();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (!isOpen) { setQuery(''); setSelectedIdx(0); }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[selectedIdx]?.action();
    } else if (e.key === 'Escape') {
      close();
    }
  };

  let globalIdx = 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed z-50 top-[15%] left-1/2 -translate-x-1/2 w-full max-w-xl"
          >
            <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-2xl shadow-2xl overflow-hidden">
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[rgb(var(--border-color))]">
                <Search className="w-4 h-4 text-[rgb(var(--text-muted))] shrink-0" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search pages, games, or actions..."
                  className="flex-1 bg-transparent text-sm text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none"
                />
                <kbd className="text-[10px] px-1.5 py-0.5 bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded text-[rgb(var(--text-muted))] font-mono">ESC</kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-[rgb(var(--text-muted))]">No results found</div>
                ) : (
                  Object.entries(grouped).map(([group, items]) => (
                    <div key={group}>
                      <div className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[rgb(var(--text-muted))]">
                        {group}
                      </div>
                      {items.map((item) => {
                        const idx = globalIdx++;
                        return (
                          <button
                            key={item.id}
                            onMouseEnter={() => setSelectedIdx(idx)}
                            onClick={item.action}
                            className={cn(
                              'flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-colors text-left',
                              idx === selectedIdx
                                ? 'bg-[rgb(var(--accent)/0.08)] text-[rgb(var(--text-primary))]'
                                : 'text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))]'
                            )}
                          >
                            <span className="shrink-0 w-5 h-5 flex items-center justify-center text-[rgb(var(--text-secondary))]">
                              {item.icon}
                            </span>
                            <span className="flex-1 min-w-0">
                              <span className="font-medium text-[rgb(var(--text-primary))]">{item.label}</span>
                              {item.description && (
                                <span className="ml-2 text-xs text-[rgb(var(--text-muted))]">{item.description}</span>
                              )}
                            </span>
                            {idx === selectedIdx && <ArrowRight className="w-3.5 h-3.5 text-[rgb(var(--text-muted))]" />}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-[rgb(var(--border-color))] px-4 py-2 flex items-center gap-3">
                <div className="flex items-center gap-1 text-[10px] text-[rgb(var(--text-muted))]">
                  <kbd className="px-1 py-0.5 bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded font-mono">↑↓</kbd>
                  <span>navigate</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-[rgb(var(--text-muted))]">
                  <kbd className="px-1 py-0.5 bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded font-mono">↵</kbd>
                  <span>select</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-[rgb(var(--text-muted))]">
                  <kbd className="px-1 py-0.5 bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded font-mono">esc</kbd>
                  <span>close</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
