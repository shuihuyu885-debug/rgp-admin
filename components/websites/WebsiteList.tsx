'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, ArrowRight, ExternalLink, LayoutGrid, List } from 'lucide-react';
import { MOCK_WEBSITES } from '@/data/websites.data';
import { cn, formatNumber, formatCurrency, formatRelative } from '@/lib/utils';
import type { WebsiteStatus } from '@/types/website.types';

const STATUS_STYLES: Record<WebsiteStatus, { label: string; dot: string; text: string; bg: string }> = {
  live: { label: 'Live', dot: 'bg-emerald-400', text: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  staging: { label: 'Staging', dot: 'bg-blue-400', text: 'text-blue-400', bg: 'bg-blue-400/10' },
  maintenance: { label: 'Maintenance', dot: 'bg-amber-400', text: 'text-amber-400', bg: 'bg-amber-400/10' },
  offline: { label: 'Offline', dot: 'bg-slate-400', text: 'text-slate-400', bg: 'bg-slate-400/10' },
};

export function WebsiteList() {
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const liveCount = MOCK_WEBSITES.filter((w) => w.status === 'live').length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Websites</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{liveCount} live · {MOCK_WEBSITES.length} total</p>
        </div>
        <div className="flex items-center gap-2">
          {/* View toggle */}
          <div className="flex items-center bg-[rgb(var(--surface-elevated))] rounded-lg p-0.5 border border-[rgb(var(--border-color))]">
            <button
              onClick={() => setView('grid')}
              className={cn('p-1.5 rounded-md transition-colors', view === 'grid' ? 'bg-[rgb(var(--surface))] text-[rgb(var(--text-primary))] shadow-sm' : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]')}
              title="Card view"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setView('table')}
              className={cn('p-1.5 rounded-md transition-colors', view === 'table' ? 'bg-[rgb(var(--surface))] text-[rgb(var(--text-primary))] shadow-sm' : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]')}
              title="Table view"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
          <Link
            href="/websites/new"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[rgb(var(--accent))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" /> Add Website
          </Link>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {MOCK_WEBSITES.map((website) => {
            const s = STATUS_STYLES[website.status];
            return (
              <div key={website.id} className="group bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 card-hover hover:border-[rgb(var(--accent)/0.4)] transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">{website.displayName}</h3>
                      <span className={cn('flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium', s.bg, s.text)}>
                        <span className={cn('w-1.5 h-1.5 rounded-full', s.dot)} />
                        {s.label}
                      </span>
                    </div>
                    <a
                      href={`https://${website.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-[rgb(var(--text-muted))] hover:text-[rgb(var(--accent))] transition-colors mt-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {website.domain}
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                <div className="text-xs text-[rgb(var(--text-secondary))] mb-4">
                  <span className="text-[rgb(var(--text-muted))]">Operator: </span>
                  {website.operator.name}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center p-2 rounded-lg bg-[rgb(var(--surface-elevated))]">
                    <p className="text-base font-bold text-[rgb(var(--text-primary))]">{website.enabledGames.length}</p>
                    <p className="text-[10px] text-[rgb(var(--text-muted))]">Games</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-[rgb(var(--surface-elevated))]">
                    <p className="text-base font-bold text-[rgb(var(--text-primary))]">{formatNumber(website.monthlyActiveUsers)}</p>
                    <p className="text-[10px] text-[rgb(var(--text-muted))]">MAU</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-[rgb(var(--surface-elevated))]">
                    <p className="text-base font-bold text-[rgb(var(--text-primary))]">{formatCurrency(website.totalWagered)}</p>
                    <p className="text-[10px] text-[rgb(var(--text-muted))]">Wagered</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[rgb(var(--border-color))]">
                  <div className="text-xs text-[rgb(var(--text-muted))]">
                    {website.lastDeployedAt ? `Deployed ${formatRelative(website.lastDeployedAt)}` : 'Never deployed'}
                  </div>
                  <Link
                    href={`/websites/${website.id}`}
                    className="flex items-center gap-1 text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity"
                  >
                    Manage <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[rgb(var(--border-color))] bg-[rgb(var(--surface-elevated))]">
                <th className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">Website</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">Operator</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">Games</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">MAU</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">Total Wagered</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wider">Last Deploy</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgb(var(--border-color))]">
              {MOCK_WEBSITES.map((website) => {
                const s = STATUS_STYLES[website.status];
                return (
                  <tr key={website.id} className="hover:bg-[rgb(var(--surface-elevated))] transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium text-[rgb(var(--text-primary))]">{website.displayName}</div>
                      <a
                        href={`https://${website.domain}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-[rgb(var(--text-muted))] hover:text-[rgb(var(--accent))] transition-colors mt-0.5"
                      >
                        {website.domain} <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('flex items-center gap-1.5 w-fit px-2 py-0.5 rounded-full text-[10px] font-medium', s.bg, s.text)}>
                        <span className={cn('w-1.5 h-1.5 rounded-full', s.dot)} />
                        {s.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[rgb(var(--text-secondary))]">{website.operator.name}</td>
                    <td className="px-4 py-3 text-right text-sm font-medium text-[rgb(var(--text-primary))]">{website.enabledGames.length}</td>
                    <td className="px-4 py-3 text-right text-sm text-[rgb(var(--text-secondary))]">{formatNumber(website.monthlyActiveUsers)}</td>
                    <td className="px-4 py-3 text-right text-sm text-[rgb(var(--text-secondary))]">{formatCurrency(website.totalWagered)}</td>
                    <td className="px-4 py-3 text-right text-xs text-[rgb(var(--text-muted))]">
                      {website.lastDeployedAt ? formatRelative(website.lastDeployedAt) : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/websites/${website.id}`}
                        className="flex items-center gap-1 text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity justify-end"
                      >
                        Manage <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
