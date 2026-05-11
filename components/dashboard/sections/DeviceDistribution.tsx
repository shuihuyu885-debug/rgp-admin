'use client';

import React, { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { useDashboardFilters } from '../FilterContext';
import { DashboardCard } from '../DashboardCard';

const SEGMENTS = [
  { key: 'smartphoneIos', label: 'iOS', color: '#60a5fa' },
  { key: 'smartphoneAndroid', label: 'Android', color: '#34d399' },
  { key: 'desktop', label: 'Desktop', color: '#a78bfa' },
  { key: 'tablet', label: 'Tablet', color: '#fb923c' },
] as const;

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="font-medium text-[rgb(var(--text-primary))] mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {p.value}%
        </p>
      ))}
    </div>
  );
}

export function DeviceDistribution() {
  const { filters } = useDashboardFilters();

  const filteredDevices = useMemo(() => {
    if (filters.market === 'all') return ANALYTICS_DASHBOARD.devices;
    return ANALYTICS_DASHBOARD.devices.filter((d) => d.market === filters.market);
  }, [filters.market]);

  const chartData = filteredDevices.map((d) => ({
    market: d.market,
    smartphoneIos: d.smartphoneIos,
    smartphoneAndroid: d.smartphoneAndroid,
    desktop: d.desktop,
    tablet: d.tablet,
  }));

  const insight =
    filteredDevices.length === 1
      ? filteredDevices[0].insight
      : 'UK is overwhelmingly mobile-first while US shows materially higher desktop usage.';

  return (
    <DashboardCard
      title="Device Distribution"
      subtitle="Share of activity by device, per market"
      insight={insight}
    >
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-color))" vertical={false} />
            <XAxis dataKey="market" tick={{ fontSize: 11, fill: 'rgb(var(--text-secondary))' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} unit="%" axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgb(var(--surface-hover))' }} />
            {SEGMENTS.map((s) => (
              <Bar key={s.key} dataKey={s.key} stackId="device" name={s.label} fill={s.color} radius={s.key === 'tablet' ? [4, 4, 0, 0] : 0} maxBarSize={70}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={s.color} />
                ))}
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 pt-3 border-t border-[rgb(var(--border-subtle))]">
        {SEGMENTS.map((s) => (
          <div key={s.key} className="flex items-center gap-1.5 text-[11px] text-[rgb(var(--text-secondary))]">
            <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
            {s.label}
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
