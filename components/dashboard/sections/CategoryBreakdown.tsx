'use client';

import React, { useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { DashboardCard } from '../DashboardCard';
import { formatCurrency, cn } from '@/lib/utils';

type ViewMode = 'donut' | 'list';

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="font-medium text-[rgb(var(--text-primary))]">{d.category}</p>
      <p className="text-[rgb(var(--text-secondary))]">{formatCurrency(d.wager)} · {d.share.toFixed(1)}%</p>
    </div>
  );
}

export function CategoryBreakdown() {
  const data = ANALYTICS_DASHBOARD.categoryBreakdown;
  const [view, setView] = useState<ViewMode>('donut');
  const total = data.reduce((sum, d) => sum + d.wager, 0);

  const actions = (
    <div className="flex items-center bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-md overflow-hidden">
      {(['donut', 'list'] as const).map((v) => (
        <button
          key={v}
          onClick={() => setView(v)}
          className={cn('px-2 py-1 text-[11px] transition-colors capitalize', view === v ? 'bg-[rgb(var(--accent)/0.12)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-secondary))]')}
        >
          {v}
        </button>
      ))}
    </div>
  );

  return (
    <DashboardCard
      title="Wager by Game Category"
      subtitle={`Total wager ${formatCurrency(total)}`}
      actions={actions}
      insight="Slots remain the dominant revenue category — Live Casino is the secondary engine."
    >
      <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 items-center">
        <div className="h-[180px] relative">
          {view === 'donut' && (
            <>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<ChartTooltip />} />
                  <Pie data={data} dataKey="wager" nameKey="category" innerRadius={50} outerRadius={75} paddingAngle={2} stroke="none">
                    {data.map((d) => (
                      <Cell key={d.category} fill={d.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="text-[10px] uppercase tracking-wide text-[rgb(var(--text-muted))] font-semibold">Total</div>
                <div className="text-base font-semibold text-[rgb(var(--text-primary))]">{formatCurrency(total)}</div>
              </div>
            </>
          )}
          {view === 'list' && (
            <div className="h-full flex flex-col justify-center">
              {data.map((d) => (
                <div key={d.category} className="py-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[rgb(var(--text-secondary))]">{d.category}</span>
                    <span className="font-medium text-[rgb(var(--text-primary))]">{d.share.toFixed(1)}%</span>
                  </div>
                  <div className="mt-1 h-1.5 bg-[rgb(var(--surface-elevated))] rounded-full overflow-hidden">
                    <div className="h-full" style={{ width: `${d.share}%`, background: d.color }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          {data.map((d) => (
            <div key={d.category} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
                <span className="text-[rgb(var(--text-secondary))]">{d.category}</span>
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <span className="font-medium text-[rgb(var(--text-primary))]">{formatCurrency(d.wager)}</span>
                <span className="text-[rgb(var(--text-muted))] w-12 text-right">{d.share.toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
