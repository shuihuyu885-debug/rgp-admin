'use client';

import React from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { DashboardCard } from '../DashboardCard';

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="font-medium text-[rgb(var(--text-primary))]">{label} sessions</p>
      <p style={{ color: payload[0].color }}>{payload[0].value}% of players</p>
    </div>
  );
}

export function SessionFrequency() {
  const { average, distribution } = ANALYTICS_DASHBOARD.sessionFrequency;

  return (
    <DashboardCard
      title="Session Frequency"
      subtitle="Sessions per active player"
      insight="Most players land in the 4–6 sessions/week band — a sustainable engagement core."
    >
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 items-center">
        <div className="md:border-r md:border-[rgb(var(--border-subtle))] md:pr-4">
          <div className="text-[10px] uppercase tracking-wide text-[rgb(var(--text-muted))] font-semibold">Average</div>
          <div className="text-3xl font-semibold text-[rgb(var(--text-primary))] tracking-tight">{average.toFixed(1)}</div>
          <div className="text-xs text-[rgb(var(--text-secondary))]">sessions / player</div>
        </div>

        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distribution} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <XAxis dataKey="bucket" tick={{ fontSize: 10, fill: 'rgb(var(--text-secondary))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} unit="%" axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgb(var(--surface-hover))' }} />
              <Bar dataKey="share" fill="#a78bfa" radius={[4, 4, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardCard>
  );
}
