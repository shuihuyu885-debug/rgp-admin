'use client';

import React from 'react';
import { useDashboardFilters } from './FilterContext';
import type { DashboardFilters, DateRangeKey, GameCategoryFilter, Market } from '@/types/dashboard.types';
import { cn } from '@/lib/utils';
import { Calendar, Globe2, Building2, Layers, ArrowLeftRight, X } from 'lucide-react';

const DATE_OPTIONS: { value: DateRangeKey; label: string }[] = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: 'qtd', label: 'This quarter' },
  { value: 'custom', label: 'Custom range' },
];

const MARKET_OPTIONS: { value: Market; label: string }[] = [
  { value: 'all', label: 'All markets' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'US', label: 'United States' },
];

const OPERATOR_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All operators' },
  { value: 'royal-vegas', label: 'Royal Vegas' },
  { value: 'spin-palace', label: 'Spin Palace' },
  { value: 'casino-sol', label: 'Casino Sol' },
];

const CATEGORY_OPTIONS: { value: GameCategoryFilter; label: string }[] = [
  { value: 'all', label: 'All categories' },
  { value: 'slots', label: 'Slots' },
  { value: 'live', label: 'Live Casino' },
  { value: 'table', label: 'Table Games' },
  { value: 'instant', label: 'Instant Win' },
];

interface SelectFieldProps<V extends string> {
  icon: React.ReactNode;
  label: string;
  value: V;
  onChange: (v: V) => void;
  options: { value: V; label: string }[];
}

function SelectField<V extends string>({ icon, label, value, onChange, options }: SelectFieldProps<V>) {
  return (
    <label className="flex items-center gap-2 bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-lg px-3 py-2 text-xs text-[rgb(var(--text-secondary))] focus-within:border-[rgb(var(--accent))] transition-colors">
      <span className="text-[rgb(var(--text-muted))] shrink-0">{icon}</span>
      <span className="text-[10px] uppercase tracking-wide text-[rgb(var(--text-muted))] font-semibold">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as V)}
        className="bg-transparent text-[rgb(var(--text-primary))] text-xs font-medium focus:outline-none cursor-pointer pr-1"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-[rgb(var(--surface))] text-[rgb(var(--text-primary))]">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

const ACTIVE_LABEL: Record<keyof DashboardFilters, (v: any) => string | null> = {
  dateRange: (v) => DATE_OPTIONS.find((o) => o.value === v)?.label ?? null,
  market: (v) => (v === 'all' ? null : MARKET_OPTIONS.find((o) => o.value === v)?.label ?? null),
  operator: (v) => (v === 'all' ? null : OPERATOR_OPTIONS.find((o) => o.value === v)?.label ?? null),
  category: (v) => (v === 'all' ? null : CATEGORY_OPTIONS.find((o) => o.value === v)?.label ?? null),
  compare: (v) => (v ? 'Compare ON' : 'Compare OFF'),
};

export function FilterBar() {
  const { filters, setFilter, reset, hasActive } = useDashboardFilters();

  const activeChips = (Object.keys(filters) as (keyof DashboardFilters)[])
    .map((k) => ({ key: k, label: ACTIVE_LABEL[k](filters[k]) }))
    .filter((c) => c.label);

  return (
    <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SelectField
          icon={<Calendar className="w-3.5 h-3.5" />}
          label="Range"
          value={filters.dateRange}
          onChange={(v) => setFilter('dateRange', v)}
          options={DATE_OPTIONS}
        />
        <SelectField
          icon={<Globe2 className="w-3.5 h-3.5" />}
          label="Market"
          value={filters.market}
          onChange={(v) => setFilter('market', v)}
          options={MARKET_OPTIONS}
        />
        <SelectField
          icon={<Building2 className="w-3.5 h-3.5" />}
          label="Operator"
          value={filters.operator}
          onChange={(v) => setFilter('operator', v)}
          options={OPERATOR_OPTIONS}
        />
        <SelectField
          icon={<Layers className="w-3.5 h-3.5" />}
          label="Category"
          value={filters.category}
          onChange={(v) => setFilter('category', v)}
          options={CATEGORY_OPTIONS}
        />

        <button
          onClick={() => setFilter('compare', !filters.compare)}
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg text-xs border transition-colors',
            filters.compare
              ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]'
              : 'border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]',
          )}
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          Compare vs previous
          <span
            className={cn(
              'ml-1 inline-flex items-center justify-center text-[10px] px-1.5 py-0.5 rounded-md font-semibold',
              filters.compare ? 'bg-[rgb(var(--accent))] text-white' : 'bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))]',
            )}
          >
            {filters.compare ? 'ON' : 'OFF'}
          </span>
        </button>

        {hasActive && (
          <button
            onClick={reset}
            className="ml-auto flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Reset filters
          </button>
        )}
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[rgb(var(--border-subtle))]">
          <span className="text-[10px] uppercase tracking-wide font-semibold text-[rgb(var(--text-muted))]">Active</span>
          {activeChips.map((c) => (
            <span
              key={c.key}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] rounded-md bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-secondary))]"
            >
              {c.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
