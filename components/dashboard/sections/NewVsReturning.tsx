'use client';

import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { DashboardCard } from '../DashboardCard';
import { formatNumber } from '@/lib/utils';

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="font-medium text-[rgb(var(--text-primary))] mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {formatNumber(p.value)}
        </p>
      ))}
    </div>
  );
}

export function NewVsReturning() {
  const data = ANALYTICS_DASHBOARD.newVsReturning;
  const latest = data[data.length - 1];
  const total = latest.newPlayers + latest.returning;
  const returningShare = (latest.returning / total) * 100;

  return (
    <DashboardCard
      title="New vs Returning Players"
      subtitle="Last 4 weeks"
      insight={`Returning players make up ${returningShare.toFixed(1)}% of weekly volume — a healthy retention signal.`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[1fr_140px] gap-4 items-center">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-color))" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'rgb(var(--text-secondary))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} tickFormatter={(v) => formatNumber(v)} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgb(var(--surface-hover))' }} />
              <Bar dataKey="returning" name="Returning" stackId="players" fill="#60a5fa" maxBarSize={50} />
              <Bar dataKey="newPlayers" name="New" stackId="players" fill="#34d399" maxBarSize={50} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3 md:border-l md:border-[rgb(var(--border-subtle))] md:pl-4">
          <div>
            <div className="text-[10px] uppercase tracking-wide text-[rgb(var(--text-muted))] font-semibold">Returning</div>
            <div className="text-xl font-semibold text-[rgb(var(--text-primary))]">{returningShare.toFixed(1)}%</div>
            <div className="text-[11px] text-[rgb(var(--text-secondary))]">{formatNumber(latest.returning)} players</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wide text-[rgb(var(--text-muted))] font-semibold">New</div>
            <div className="text-xl font-semibold text-[rgb(var(--text-primary))]">{(100 - returningShare).toFixed(1)}%</div>
            <div className="text-[11px] text-[rgb(var(--text-secondary))]">{formatNumber(latest.newPlayers)} players</div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
