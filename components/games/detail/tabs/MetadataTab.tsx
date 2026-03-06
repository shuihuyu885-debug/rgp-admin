'use client';

import { useState } from 'react';
import { Edit, Check, X } from 'lucide-react';
import type { Game } from '@/types/game.types';
import { cn, formatDate } from '@/lib/utils';
import { toast } from 'sonner';

interface MetadataTabProps {
  game: Game;
}

export function MetadataTab({ game }: MetadataTabProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(game.metadata.title);
  const [description, setDescription] = useState(game.metadata.description);
  const [shortDesc, setShortDesc] = useState(game.metadata.shortDescription);

  const handleSave = () => {
    setEditing(false);
    toast.success('Metadata saved successfully');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Game Metadata</h3>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
            <Edit className="w-3.5 h-3.5" /> Edit
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={() => setEditing(false)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
            <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[rgb(var(--accent))] text-white hover:opacity-90 transition-opacity">
              <Check className="w-3.5 h-3.5" /> Save
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5 block">Title</label>
          {editing ? (
            <input value={title} onChange={(e) => setTitle(e.target.value)} className={cn('w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')} />
          ) : (
            <p className="text-sm text-[rgb(var(--text-primary))] px-3 py-2 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">{title}</p>
          )}
        </div>

        <div>
          <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5 block">Short Description</label>
          {editing ? (
            <input value={shortDesc} onChange={(e) => setShortDesc(e.target.value)} className={cn('w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors')} />
          ) : (
            <p className="text-sm text-[rgb(var(--text-primary))] px-3 py-2 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">{shortDesc}</p>
          )}
        </div>

        <div>
          <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5 block">Description</label>
          {editing ? (
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className={cn('w-full px-3 py-2 rounded-lg text-sm bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] outline-none focus:border-[rgb(var(--accent))] transition-colors resize-none')} />
          ) : (
            <p className="text-sm text-[rgb(var(--text-secondary))] px-3 py-2 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] leading-relaxed">{description}</p>
          )}
        </div>
      </div>

      <div className="border-t border-[rgb(var(--border-color))] pt-5">
        <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Game Specifications</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: 'Release Date', value: formatDate(game.metadata.releaseDate) },
            { label: 'Volatility', value: game.metadata.volatility, capitalize: true },
            { label: 'RTP', value: `${game.metadata.rtp.toFixed(2)}%`, mono: true },
            { label: 'Min Bet', value: `$${game.metadata.minBet.toFixed(2)}`, mono: true },
            { label: 'Max Bet', value: `$${game.metadata.maxBet.toFixed(2)}`, mono: true },
            ...(game.metadata.reels ? [{ label: 'Reels', value: game.metadata.reels.toString() }] : []),
            ...(game.metadata.paylines ? [{ label: 'Paylines', value: game.metadata.paylines.toString() }] : []),
          ].map(({ label, value, capitalize, mono }) => (
            <div key={label} className="p-3 rounded-lg bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]">
              <p className="text-[10px] text-[rgb(var(--text-muted))]">{label}</p>
              <p className={cn('text-sm font-medium text-[rgb(var(--text-primary))] mt-0.5', capitalize && 'capitalize', mono && 'font-mono text-xs')}>{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
