'use client';

import React from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { Sparkles, TrendingUp, Users, Clock, ArrowUp, ArrowDown, Minus, Info } from 'lucide-react';
import * as Tooltip from '@radix-ui/react-tooltip';
import type { AnalyticsKpi } from '@/types/dashboard.types';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';

const ICONS: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Sparkles: Sparkles as any,
  TrendingUp: TrendingUp as any,
  Users: Users as any,
  Clock: Clock as any,
};

function formatValue(value: number, unit?: AnalyticsKpi['unit']): string {
  switch (unit) {
    case 'currency':
      return formatCurrency(value);
    case 'percent':
      return `${value.toFixed(1)}%`;
    case 'duration': {
      const m = Math.floor(value / 60);
      const s = value % 60;
      return s === 0 ? `${m}m` : `${m}m ${s}s`;
    }
    default:
      return formatNumber(value);
  }
}

interface KpiCardProps {
  kpi: AnalyticsKpi;
  showCompare: boolean;
}

export function KpiCard({ kpi, showCompare }: KpiCardProps) {
  const Icon = ICONS[kpi.icon] ?? TrendingUp;
  const trendData = kpi.trend.map((value, i) => ({ i, value }));
  const gradientId = `kpi-grad-${kpi.id}`;

  const deltaColor =
    kpi.changeDirection === 'up'
      ? 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/10'
      : kpi.changeDirection === 'down'
        ? 'text-rose-500 dark:text-rose-400 bg-rose-500/10'
        : 'text-[rgb(var(--text-muted))] bg-[rgb(var(--surface-elevated))]';

  const DeltaIcon =
    kpi.changeDirection === 'up' ? ArrowUp : kpi.changeDirection === 'down' ? ArrowDown : Minus;

  return (
    <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 card-hover flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: `${kpi.color}1a` }}
        >
          <Icon className="w-5 h-5" style={{ color: kpi.color } as React.CSSProperties} />
        </div>

        <Tooltip.Provider delayDuration={120}>
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                aria-label="Metric definition"
                className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))] transition-colors"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="top"
                sideOffset={6}
                className="max-w-xs px-3 py-2 text-xs leading-relaxed bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border-color))] rounded-lg shadow-xl z-50"
              >
                {kpi.description}
                <Tooltip.Arrow className="fill-[rgb(var(--surface-elevated))]" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      </div>

      <div>
        <div className="text-2xl font-semibold text-[rgb(var(--text-primary))] tracking-tight">
          {formatValue(kpi.value, kpi.unit)}
        </div>
        <div className="text-xs text-[rgb(var(--text-secondary))] mt-1">{kpi.label}</div>
      </div>

      <div className="flex items-end justify-between gap-3">
        {showCompare ? (
          <span className={cn('inline-flex items-center gap-1 text-[11px] font-medium px-1.5 py-0.5 rounded-md', deltaColor)}>
            <DeltaIcon className="w-3 h-3" />
            {kpi.change > 0 ? '+' : ''}
            {kpi.change.toFixed(1)}%
            <span className="text-[10px] text-[rgb(var(--text-muted))] font-normal ml-0.5">vs prev</span>
          </span>
        ) : (
          <span className="text-[11px] text-[rgb(var(--text-muted))]">No comparison</span>
        )}

        <div className="w-[55%] h-10 -mb-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={kpi.color} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={kpi.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke={kpi.color}
                strokeWidth={1.75}
                fill={`url(#${gradientId})`}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
