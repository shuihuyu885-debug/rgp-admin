'use client';

import React from 'react';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { DashboardCard } from '../DashboardCard';
import { cn } from '@/lib/utils';
import { Lightbulb, TrendingUp, AlertTriangle, Sparkles, ArrowRight } from 'lucide-react';
import type { InsightItem } from '@/types/dashboard.types';

const SEVERITY: Record<InsightItem['severity'], { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; color: string; bg: string; label: string }> = {
  info: { icon: Lightbulb, color: 'text-sky-500 dark:text-sky-400', bg: 'bg-sky-500/10', label: 'Insight' },
  positive: { icon: TrendingUp, color: 'text-emerald-500 dark:text-emerald-400', bg: 'bg-emerald-500/10', label: 'Positive' },
  warning: { icon: AlertTriangle, color: 'text-amber-500 dark:text-amber-400', bg: 'bg-amber-500/10', label: 'Watch' },
  opportunity: { icon: Sparkles, color: 'text-violet-500 dark:text-violet-400', bg: 'bg-violet-500/10', label: 'Opportunity' },
};

const RELATED_LABEL: Record<NonNullable<InsightItem['related']>, string> = {
  device: 'Device Distribution',
  hourly: 'Activity by Time of Day',
  category: 'Category breakdown',
  topGames: 'Top games',
  newReturning: 'New vs Returning',
  markets: 'Top markets',
};

const PRIORITY: Record<InsightItem['severity'], number> = {
  warning: 0,
  info: 1,
  positive: 2,
  opportunity: 3,
};

export function InsightsList() {
  const insights = [...ANALYTICS_DASHBOARD.insights].sort(
    (a, b) => PRIORITY[a.severity] - PRIORITY[b.severity],
  );

  return (
    <DashboardCard
      title="Key Insights & Alerts"
      subtitle="Anomalies first, then behavioural patterns and growth opportunities"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {insights.map((ins) => {
          const cfg = SEVERITY[ins.severity];
          const Icon = cfg.icon;
          return (
            <article
              key={ins.id}
              className="group flex gap-3 p-3.5 rounded-lg border border-[rgb(var(--border-subtle))] hover:border-[rgb(var(--border-color))] hover:bg-[rgb(var(--surface-elevated))] transition-colors"
            >
              <span className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', cfg.bg)}>
                <Icon className={cn('w-4 h-4', cfg.color)} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn('text-[10px] uppercase tracking-wide font-semibold', cfg.color)}>{cfg.label}</span>
                  {ins.related && (
                    <span className="text-[10px] text-[rgb(var(--text-muted))]">· {RELATED_LABEL[ins.related]}</span>
                  )}
                </div>
                <h4 className="text-xs font-semibold text-[rgb(var(--text-primary))] mb-0.5">{ins.title}</h4>
                <p className="text-xs text-[rgb(var(--text-secondary))] leading-relaxed">{ins.detail}</p>
              </div>
              {ins.related && (
                <ArrowRight className="w-3.5 h-3.5 text-[rgb(var(--text-muted))] group-hover:text-[rgb(var(--accent))] transition-colors mt-1.5 shrink-0" />
              )}
            </article>
          );
        })}
      </div>
    </DashboardCard>
  );
}
