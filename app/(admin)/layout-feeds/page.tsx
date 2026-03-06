'use client';

import { Plus, LayoutTemplate, GripVertical, Eye, Edit, Trash2 } from 'lucide-react';

const MOCK_FEEDS = [
  { id: '1', name: 'Homepage Hero', type: 'banner-carousel', slots: 5, active: true, lastUpdated: '2025-01-18' },
  { id: '2', name: 'Featured Games Grid', type: 'game-grid', slots: 12, active: true, lastUpdated: '2025-01-15' },
  { id: '3', name: 'New Releases Row', type: 'horizontal-scroll', slots: 8, active: true, lastUpdated: '2025-01-10' },
  { id: '4', name: 'Jackpot Ticker', type: 'ticker', slots: 4, active: false, lastUpdated: '2025-01-05' },
  { id: '5', name: 'Provider Spotlight', type: 'featured-provider', slots: 1, active: true, lastUpdated: '2025-01-20' },
];

const TYPE_COLORS: Record<string, string> = {
  'banner-carousel': '#60a5fa',
  'game-grid': '#34d399',
  'horizontal-scroll': '#f472b6',
  'ticker': '#fb923c',
  'featured-provider': '#a78bfa',
};

export default function LayoutFeedsPage() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Layout Feeds</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">Manage dynamic content feeds for operator websites</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[rgb(var(--accent))] text-white text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" /> New Feed
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {MOCK_FEEDS.map((feed) => (
          <div key={feed.id} className="group bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-4 hover:border-[rgb(var(--accent)/0.3)] transition-colors card-hover">
            <div className="flex items-center gap-4">
              <GripVertical className="w-4 h-4 text-[rgb(var(--text-muted))] cursor-grab opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${TYPE_COLORS[feed.type]}20` }}>
                <LayoutTemplate className="w-4 h-4" style={{ color: TYPE_COLORS[feed.type] }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-[rgb(var(--text-primary))]">{feed.name}</p>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${feed.active ? 'bg-emerald-400/10 text-emerald-400' : 'bg-slate-400/10 text-slate-400'}`}>
                    {feed.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-xs text-[rgb(var(--text-muted))] mt-0.5">{feed.type.replace(/-/g, ' ')} · {feed.slots} slot{feed.slots !== 1 ? 's' : ''}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 rounded-lg hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <button className="p-2 rounded-lg hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors">
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button className="p-2 rounded-lg hover:bg-rose-400/10 text-[rgb(var(--text-muted))] hover:text-rose-400 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
