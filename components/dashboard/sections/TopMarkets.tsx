'use client';

import React, { useMemo, useState } from 'react';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { DashboardCard } from '../DashboardCard';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';

type SortBy = 'wager' | 'players' | 'growth';

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'wager', label: 'Wager' },
  { value: 'players', label: 'Players' },
  { value: 'growth', label: 'Growth' },
];

export function TopMarkets() {
  const [sortBy, setSortBy] = useState<SortBy>('wager');
  const rows = useMemo(() => {
    const r = [...ANALYTICS_DASHBOARD.topMarkets];
    r.sort((a, b) => {
      if (sortBy === 'wager') return b.wager - a.wager;
      if (sortBy === 'players') return b.players - a.players;
      return b.growthPct - a.growthPct;
    });
    return r;
  }, [sortBy]);

  const max = Math.max(...rows.map((r) => r.wager));

  const actions = (
    <div className="flex items-center bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-md overflow-hidden">
      {SORT_OPTIONS.map((o) => (
        <button
          key={o.value}
          onClick={() => setSortBy(o.value)}
          className={cn('px-2 py-1 text-[11px] transition-colors', sortBy === o.value ? 'bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-secondary))]')}
        >
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <DashboardCard
      title="Top Markets / Territories"
      subtitle="Active markets ranked by selected metric"
      actions={actions}
    >
      <ul className="space-y-2.5">
        {rows.map((row) => {
          const pct = (row.wager / max) * 100;
          const positive = row.growthPct >= 0;
          return (
            <li key={row.market} className="grid grid-cols-[28px_1fr_auto_auto_64px] items-center gap-3">
              <span className="text-lg leading-none" aria-hidden>{row.flag}</span>
              <div className="min-w-0">
                <div className="text-xs font-medium text-[rgb(var(--text-primary))] truncate">{row.market}</div>
                <div className="mt-1 h-1.5 bg-[rgb(var(--surface-elevated))] rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-[rgb(var(--accent))]" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <span className="text-xs font-medium text-[rgb(var(--text-primary))] tabular-nums">{formatCurrency(row.wager)}</span>
              <span className="text-[11px] text-[rgb(var(--text-secondary))] tabular-nums hidden sm:inline">{formatNumber(row.players)}</span>
              <span className={cn(
                'inline-flex items-center justify-end gap-0.5 text-[11px] font-medium tabular-nums',
                positive ? 'text-emerald-500 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400',
              )}>
                {positive ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                {Math.abs(row.growthPct).toFixed(1)}%
              </span>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}
