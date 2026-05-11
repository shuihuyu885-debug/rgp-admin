'use client';

import React, { useMemo, useState } from 'react';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { useDashboardFilters } from '../FilterContext';
import { DashboardCard } from '../DashboardCard';
import type { TopGameRow } from '@/types/dashboard.types';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';

type Metric = 'wager' | 'players';
type SortKey = 'value' | 'growth';

interface TopGamesCardProps {
  metric: Metric;
}

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'slots', label: 'Slots' },
  { value: 'live', label: 'Live' },
  { value: 'table', label: 'Table' },
  { value: 'instant', label: 'Instant' },
] as const;

export function TopGamesCard({ metric }: TopGamesCardProps) {
  const { filters } = useDashboardFilters();
  const [localCategory, setLocalCategory] = useState<typeof CATEGORY_OPTIONS[number]['value']>('all');
  const [sortBy, setSortBy] = useState<SortKey>('value');

  const baseRows: TopGameRow[] = metric === 'wager'
    ? ANALYTICS_DASHBOARD.topGamesByWager
    : ANALYTICS_DASHBOARD.topGamesByPlayers;

  const effectiveCategory = filters.category !== 'all' ? filters.category : localCategory;

  const rows = useMemo(() => {
    let r = [...baseRows];
    if (effectiveCategory !== 'all') r = r.filter((g) => g.category === effectiveCategory);
    r.sort((a, b) => (sortBy === 'value'
      ? (metric === 'wager' ? b.wager - a.wager : b.players - a.players)
      : b.changePct - a.changePct));
    return r.slice(0, 10);
  }, [baseRows, effectiveCategory, sortBy, metric]);

  const max = Math.max(...rows.map((r) => (metric === 'wager' ? r.wager : r.players)), 1);

  const title = metric === 'wager' ? 'Top Games by Wager Amount' : 'Top Games by Active Players';
  const subtitle = metric === 'wager' ? 'Top 10 by wager value' : 'Top 10 by unique players';
  const valueFmt = metric === 'wager' ? (v: number) => formatCurrency(v) : (v: number) => formatNumber(v);

  const actions = (
    <div className="flex items-center gap-1.5">
      {filters.category === 'all' && (
        <select
          value={localCategory}
          onChange={(e) => setLocalCategory(e.target.value as any)}
          className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-md text-[11px] px-2 py-1 text-[rgb(var(--text-secondary))] focus:outline-none cursor-pointer"
        >
          {CATEGORY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      )}
      <div className="flex items-center bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-md overflow-hidden">
        <button
          onClick={() => setSortBy('value')}
          className={cn('px-2 py-1 text-[11px] transition-colors', sortBy === 'value' ? 'bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-secondary))]')}
        >
          Value
        </button>
        <button
          onClick={() => setSortBy('growth')}
          className={cn('px-2 py-1 text-[11px] transition-colors', sortBy === 'growth' ? 'bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-secondary))]')}
        >
          Growth
        </button>
      </div>
    </div>
  );

  return (
    <DashboardCard title={title} subtitle={subtitle} actions={actions}>
      {rows.length === 0 ? (
        <div className="h-[300px] flex items-center justify-center text-xs text-[rgb(var(--text-muted))]">
          No games match the current filters.
        </div>
      ) : (
        <ul className="space-y-2.5">
          {rows.map((row) => {
            const value = metric === 'wager' ? row.wager : row.players;
            const pct = (value / max) * 100;
            const positive = row.changePct >= 0;
            return (
              <li key={row.title} className="grid grid-cols-[20px_1fr_auto_56px] items-center gap-3">
                <span className="text-[11px] text-[rgb(var(--text-muted))] font-mono tabular-nums">{String(row.rank).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[rgb(var(--text-primary))] truncate">{row.title}</div>
                  <div className="mt-1 h-1.5 bg-[rgb(var(--surface-elevated))] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: 'rgb(var(--accent))' }}
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-[rgb(var(--text-primary))] tabular-nums">{valueFmt(value)}</span>
                <span className={cn(
                  'inline-flex items-center justify-end gap-0.5 text-[11px] font-medium tabular-nums',
                  positive ? 'text-emerald-500 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400',
                )}>
                  {positive ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  {Math.abs(row.changePct).toFixed(1)}%
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardCard>
  );
}
