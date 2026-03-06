'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft, Edit, Copy, MoreHorizontal, ExternalLink,
  CheckCircle, Clock, AlertCircle, Layers, Monitor,
  Code2, Wrench, Settings, FileJson
} from 'lucide-react';
import type { Game } from '@/types/game.types';
import { cn, formatDate, formatRelative, formatBytes } from '@/lib/utils';
import { ConfigurationTab } from './tabs/ConfigurationTab';
import { MetadataTab } from './tabs/MetadataTab';
import { PropertiesTab } from './tabs/PropertiesTab';
import { ConsoleBridgeTab } from './tabs/ConsoleBridgeTab';
import { DebugTab } from './tabs/DebugTab';
import { toast } from 'sonner';

const TABS = [
  { id: 'configuration', label: 'Configuration', icon: Settings },
  { id: 'metadata', label: 'Metadata', icon: Layers },
  { id: 'properties', label: 'Properties', icon: Wrench },
  { id: 'console-bridge', label: 'Console Bridge', icon: Monitor },
  { id: 'debug', label: 'Debug', icon: Code2 },
];

const STATUS_STYLES: Record<string, { text: string; bg: string; dot: string }> = {
  active: { text: 'text-emerald-400', bg: 'bg-emerald-400/10', dot: 'bg-emerald-400' },
  inactive: { text: 'text-slate-400', bg: 'bg-slate-400/10', dot: 'bg-slate-400' },
  draft: { text: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  deprecated: { text: 'text-rose-400', bg: 'bg-rose-400/10', dot: 'bg-rose-400' },
};

interface GameDetailViewProps {
  game: Game;
}

export function GameDetailView({ game }: GameDetailViewProps) {
  const [activeTab, setActiveTab] = useState('configuration');
  const router = useRouter();
  const statusStyle = STATUS_STYLES[game.status];

  return (
    <div className="space-y-5">
      {/* Top nav */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/games/repository" className="flex items-center gap-1.5 text-sm text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Repository
          </Link>
          <span className="text-[rgb(var(--text-muted))]">/</span>
          <span className="text-sm text-[rgb(var(--text-primary))] font-medium">{game.metadata.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { navigator.clipboard.writeText(game.id); toast.success('Game ID copied'); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-[rgb(var(--text-secondary))] border border-[rgb(var(--border-color))] hover:bg-[rgb(var(--surface-elevated))] transition-colors"
          >
            <Copy className="w-3.5 h-3.5" /> ID: {game.id}
          </button>
          <Link
            href={`/games/repository/${game.id}/edit`}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[rgb(var(--accent))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Edit className="w-3.5 h-3.5" /> Edit Game
          </Link>
        </div>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-5">
        {/* Left panel */}
        <div className="space-y-4">
          {/* Game preview */}
          <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
            <div className="relative aspect-video bg-[rgb(var(--surface-elevated))]">
              <img src={game.backgroundImage} alt="" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-base font-bold text-[rgb(var(--text-primary))]">{game.metadata.title}</h1>
                  <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">{game.provider}</p>
                </div>
                <span className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium', statusStyle.bg, statusStyle.text)}>
                  <span className={cn('w-1.5 h-1.5 rounded-full', statusStyle.dot)} />
                  {game.status.charAt(0).toUpperCase() + game.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="bg-[rgb(var(--surface-elevated))] rounded-lg p-2.5">
                  <p className="text-[10px] text-[rgb(var(--text-muted))]">Category</p>
                  <p className="text-xs font-medium text-[rgb(var(--text-primary))] capitalize mt-0.5">{game.category}</p>
                </div>
                <div className="bg-[rgb(var(--surface-elevated))] rounded-lg p-2.5">
                  <p className="text-[10px] text-[rgb(var(--text-muted))]">RTP</p>
                  <p className="text-xs font-medium text-[rgb(var(--text-primary))] mt-0.5 font-mono">{game.metadata.rtp.toFixed(2)}%</p>
                </div>
                <div className="bg-[rgb(var(--surface-elevated))] rounded-lg p-2.5">
                  <p className="text-[10px] text-[rgb(var(--text-muted))]">Version</p>
                  <p className="text-xs font-medium text-[rgb(var(--text-primary))] mt-0.5 font-mono">v{game.artifact.version}</p>
                </div>
                <div className="bg-[rgb(var(--surface-elevated))] rounded-lg p-2.5">
                  <p className="text-[10px] text-[rgb(var(--text-muted))]">Volatility</p>
                  <p className="text-xs font-medium text-[rgb(var(--text-primary))] capitalize mt-0.5">{game.metadata.volatility}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Artifact info */}
          <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-4">
            <h3 className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wider mb-3">Artifact</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[rgb(var(--text-muted))]">Type</span>
                <span className="text-xs font-medium text-[rgb(var(--text-primary))] uppercase">{game.artifact.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[rgb(var(--text-muted))]">Size</span>
                <span className="text-xs font-mono text-[rgb(var(--text-primary))]">{formatBytes(game.artifact.sizeKb * 1024)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[rgb(var(--text-muted))]">Verified</span>
                {game.artifact.verified ? (
                  <span className="flex items-center gap-1 text-xs text-emerald-400"><CheckCircle className="w-3 h-3" /> Verified</span>
                ) : (
                  <span className="flex items-center gap-1 text-xs text-amber-400"><AlertCircle className="w-3 h-3" /> Unverified</span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[rgb(var(--text-muted))]">Published</span>
                <span className="text-xs text-[rgb(var(--text-primary))]">
                  {game.publishedAt ? formatDate(game.publishedAt) : '—'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[rgb(var(--text-muted))]">Updated</span>
                <span className="text-xs text-[rgb(var(--text-primary))]">{formatRelative(game.updatedAt)}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          {game.metadata.tags.length > 0 && (
            <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-4">
              <h3 className="text-xs font-semibold text-[rgb(var(--text-secondary))] uppercase tracking-wider mb-3">Tags</h3>
              <div className="flex flex-wrap gap-1.5">
                {game.metadata.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-secondary))] border border-[rgb(var(--border-color))]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right panel — tabs */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
          {/* Tab nav */}
          <div className="flex items-center border-b border-[rgb(var(--border-color))] px-4 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-3.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap',
                    activeTab === tab.id
                      ? 'border-[rgb(var(--accent))] text-[rgb(var(--accent))]'
                      : 'border-transparent text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div className="p-5">
            {activeTab === 'configuration' && <ConfigurationTab game={game} />}
            {activeTab === 'metadata' && <MetadataTab game={game} />}
            {activeTab === 'properties' && <PropertiesTab game={game} />}
            {activeTab === 'console-bridge' && <ConsoleBridgeTab game={game} />}
            {activeTab === 'debug' && <DebugTab game={game} />}
          </div>
        </div>
      </div>
    </div>
  );
}
