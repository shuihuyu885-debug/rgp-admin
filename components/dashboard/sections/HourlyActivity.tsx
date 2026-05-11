'use client';

import React, { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { useDashboardFilters } from '../FilterContext';
import { DashboardCard } from '../DashboardCard';
import type { DayTypeFilter } from '@/types/dashboard.types';
import { cn } from '@/lib/utils';

const DAY_OPTIONS: { value: DayTypeFilter; label: string }[] = [
  { value: 'all', label: 'All days' },
  { value: 'weekday', label: 'Weekdays' },
  { value: 'weekend', label: 'Weekends' },
];

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const hour = String(label).padStart(2, '0');
  return (
    <div className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="font-medium text-[rgb(var(--text-primary))] mb-1">{hour}:00</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {Math.round(p.value)}
        </p>
      ))}
    </div>
  );
}

export function HourlyActivity() {
  const { filters } = useDashboardFilters();
  const [dayType, setDayType] = useState<DayTypeFilter>('all');

  const showSplit = filters.market === 'all';

  const data = useMemo(() => {
    return ANALYTICS_DASHBOARD.hourly.map((p) => {
      const dayWeight = dayType === 'weekday' ? p.weekday / 50 : dayType === 'weekend' ? p.weekend / 50 : 1;
      return {
        hour: p.hour,
        uk: Math.round(p.uk * dayWeight * (dayType === 'all' ? 1 : 0.92)),
        us: Math.round(p.us * dayWeight * (dayType === 'all' ? 1 : 0.92)),
        all: Math.round(((p.uk + p.us) / 2) * dayWeight),
      };
    });
  }, [dayType]);

  const actions = (
    <div className="flex items-center bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-lg overflow-hidden">
      {DAY_OPTIONS.map((o) => (
        <button
          key={o.value}
          onClick={() => setDayType(o.value)}
          className={cn(
            'px-2.5 py-1 text-[11px] transition-colors',
            dayType === o.value
              ? 'bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))]'
              : 'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <DashboardCard
      title="Activity by Time of Day"
      subtitle="Relative player activity, hour-by-hour"
      actions={actions}
      insight="Peak activity occurs between 8pm and 2am with a brief dip around 10pm before climbing again."
    >
      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          {showSplit ? (
            <LineChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-color))" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} tickFormatter={(h) => `${h}h`} interval={2} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="uk" stroke="#60a5fa" strokeWidth={2} dot={false} name="UK" />
              <Line type="monotone" dataKey="us" stroke="#fb923c" strokeWidth={2} dot={false} name="US" />
            </LineChart>
          ) : (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="hourlyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-color))" vertical={false} />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} tickFormatter={(h) => `${h}h`} interval={2} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey={filters.market === 'UK' ? 'uk' : filters.market === 'US' ? 'us' : 'all'}
                stroke="#60a5fa"
                strokeWidth={2}
                fill="url(#hourlyGrad)"
                name={filters.market === 'all' ? 'Activity' : filters.market}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

      {showSplit && (
        <div className="flex items-center gap-4 mt-2 pt-3 border-t border-[rgb(var(--border-subtle))]">
          <div className="flex items-center gap-1.5 text-[11px] text-[rgb(var(--text-secondary))]">
            <span className="w-2.5 h-0.5 bg-[#60a5fa]" /> UK
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[rgb(var(--text-secondary))]">
            <span className="w-2.5 h-0.5 bg-[#fb923c]" /> US
          </div>
        </div>
      )}
    </DashboardCard>
  );
}
