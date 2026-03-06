'use client';

import Link from 'next/link';
import { MoreHorizontal, Play, Edit, Eye, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Game } from '@/types/game.types';
import { useState } from 'react';

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-emerald-400/15 text-emerald-400 border-emerald-400/20',
  inactive: 'bg-slate-400/15 text-slate-400 border-slate-400/20',
  draft: 'bg-amber-400/15 text-amber-400 border-amber-400/20',
  deprecated: 'bg-rose-400/15 text-rose-400 border-rose-400/20',
};

const CATEGORY_COLORS: Record<string, string> = {
  slots: '#60a5fa',
  table: '#34d399',
  live: '#f472b6',
  crash: '#fb923c',
  virtual: '#a78bfa',
  lottery: '#fbbf24',
};

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="group bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden card-hover">
      {/* Thumbnail */}
      <Link href={`/games/repository/${game.id}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-[rgb(var(--surface-elevated))]">
          <img
            src={game.thumbnail}
            alt={game.metadata.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Category badge */}
          <div
            className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-semibold text-white"
            style={{ background: CATEGORY_COLORS[game.category] + 'cc' }}
          >
            {game.category.toUpperCase()}
          </div>
          {/* Play overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
          </div>
        </div>
      </Link>

      {/* Card body */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/games/repository/${game.id}`} className="min-w-0">
            <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] hover:text-[rgb(var(--accent))] transition-colors truncate">
              {game.metadata.title}
            </h3>
            <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5 truncate">{game.provider}</p>
          </Link>

          {/* Actions menu */}
          <div className="relative shrink-0">
            <button
              onClick={(e) => { e.preventDefault(); setMenuOpen(!menuOpen); }}
              className="p-1 rounded-md hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 top-6 z-20 w-40 bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-lg shadow-xl overflow-hidden py-1">
                  <Link href={`/games/repository/${game.id}`} className="flex items-center gap-2 px-3 py-2 text-xs text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors" onClick={() => setMenuOpen(false)}>
                    <Eye className="w-3.5 h-3.5" /> View
                  </Link>
                  <Link href={`/games/repository/${game.id}/edit`} className="flex items-center gap-2 px-3 py-2 text-xs text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors" onClick={() => setMenuOpen(false)}>
                    <Edit className="w-3.5 h-3.5" /> Edit
                  </Link>
                  <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-rose-400 hover:bg-[rgb(var(--surface-elevated))] transition-colors" onClick={() => setMenuOpen(false)}>
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Meta row */}
        <div className="flex items-center justify-between mt-2.5">
          <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border', STATUS_STYLES[game.status])}>
            <span className={cn('w-1.5 h-1.5 rounded-full', {
              'bg-emerald-400': game.status === 'active',
              'bg-slate-400': game.status === 'inactive',
              'bg-amber-400': game.status === 'draft',
              'bg-rose-400': game.status === 'deprecated',
            })} />
            {game.status.charAt(0).toUpperCase() + game.status.slice(1)}
          </span>
          <span className="text-[10px] font-mono text-[rgb(var(--text-muted))]">RTP {game.metadata.rtp.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
}
