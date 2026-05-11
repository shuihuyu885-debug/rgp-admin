'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface DashboardCardProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  insight?: string;
  className?: string;
  children: React.ReactNode;
}

export function DashboardCard({ title, subtitle, actions, insight, className, children }: DashboardCardProps) {
  return (
    <section
      className={cn(
        'bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 flex flex-col',
        className,
      )}
    >
      <header className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">{title}</h3>
          {subtitle && (
            <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </header>

      <div className="flex-1 min-h-0">{children}</div>

      {insight && (
        <p className="text-xs text-[rgb(var(--text-secondary))] mt-4 leading-relaxed border-t border-[rgb(var(--border-subtle))] pt-3">
          <span className="text-[rgb(var(--text-muted))] uppercase tracking-wide text-[10px] font-semibold mr-1.5">Insight</span>
          {insight}
        </p>
      )}
    </section>
  );
}
