'use client';

import React from 'react';
import { MOCK_DASHBOARD } from '@/data/dashboard.data';
import { MOCK_GAMES } from '@/data/games.data';
import { formatCurrency, formatNumber, formatRelative } from '@/lib/utils';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Minus, Gamepad2, Boxes, Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  TrendingUp, Gamepad2, Boxes, Globe,
};

const ACTIVITY_ICONS: Record<string, { icon: string; color: string }> = {
  game_published: { icon: '🚀', color: 'bg-emerald-400/10 text-emerald-400' },
  config_changed: { icon: '⚙️', color: 'bg-blue-400/10 text-blue-400' },
  user_added: { icon: '👤', color: 'bg-violet-400/10 text-violet-400' },
  website_deployed: { icon: '🌐', color: 'bg-amber-400/10 text-amber-400' },
  game_updated: { icon: '🔄', color: 'bg-blue-400/10 text-blue-400' },
  resource_uploaded: { icon: '📁', color: 'bg-orange-400/10 text-orange-400' },
};

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload?.length) {
    return (
      <div className="bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] rounded-lg px-3 py-2 text-xs shadow-xl">
        <p className="font-medium text-[rgb(var(--text-primary))]">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="mt-0.5">{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
}

export function GlobalViewDashboard() {
  const { kpis, gameDistribution, providerStats, activeGamesTimeline, recentActivity } = MOCK_DASHBOARD;
  const topGames = MOCK_GAMES.filter((g) => g.status === 'active').slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Platform Overview</h1>
        <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">Global view of the RGP gaming ecosystem</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = ICON_MAP[kpi.icon] ?? TrendingUp;
          return (
            <div
              key={kpi.label}
              className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${kpi.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: kpi.color }} />
                </div>
                <span className={cn(
                  'flex items-center gap-1 text-xs font-medium',
                  kpi.changeDirection === 'up' ? 'text-emerald-400' : kpi.changeDirection === 'down' ? 'text-rose-400' : 'text-[rgb(var(--text-muted))]'
                )}>
                  {kpi.changeDirection === 'up' && <TrendingUp className="w-3 h-3" />}
                  {kpi.changeDirection === 'down' && <TrendingDown className="w-3 h-3" />}
                  {kpi.changeDirection === 'neutral' && <Minus className="w-3 h-3" />}
                  {kpi.change !== 0 ? `${kpi.change > 0 ? '+' : ''}${kpi.change}%` : '—'}
                </span>
              </div>
              <div className="text-2xl font-bold text-[rgb(var(--text-primary))]">
                {kpi.unit === '$' ? formatCurrency(kpi.value as number) : formatNumber(kpi.value as number)}
              </div>
              <div className="text-xs text-[rgb(var(--text-secondary))] mt-1">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Active Games Timeline */}
        <div className="xl:col-span-2 bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Active Games</h3>
              <p className="text-xs text-[rgb(var(--text-secondary))]">Last 12 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={activeGamesTimeline} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-color))" />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} tickFormatter={(v) => v.split(' ')[0]} />
              <YAxis tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} domain={[15, 40]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" name="Games" stroke="#60a5fa" strokeWidth={2} fill="url(#areaGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Game Distribution */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-1">Game Distribution</h3>
          <p className="text-xs text-[rgb(var(--text-secondary))] mb-3">By category</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie
                data={gameDistribution}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                dataKey="count"
                nameKey="category"
                paddingAngle={2}
              >
                {gameDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v, n) => [v, n]} contentStyle={{ background: 'rgb(var(--surface-elevated))', border: '1px solid rgb(var(--border-color))', borderRadius: '8px', fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {gameDistribution.map((d) => (
              <div key={d.category} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                  <span className="text-[rgb(var(--text-secondary))]">{d.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[rgb(var(--text-primary))]">{d.count}</span>
                  <span className="text-[rgb(var(--text-muted))]">{d.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: Provider Stats + Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Provider Stats */}
        <div className="xl:col-span-2 bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Provider Game Count</h3>
              <p className="text-xs text-[rgb(var(--text-secondary))]">Active vs total games</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={providerStats.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 20, left: 80, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-color))" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: 'rgb(var(--text-muted))' }} />
              <YAxis dataKey="provider" type="category" tick={{ fontSize: 10, fill: 'rgb(var(--text-secondary))' }} width={80} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="totalGames" name="Total" fill="rgb(var(--border-color))" radius={[0, 4, 4, 0]} />
              <Bar dataKey="activeGames" name="Active" radius={[0, 4, 4, 0]}>
                {providerStats.slice(0, 6).map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Recent Activity</h3>
          </div>
          <div className="space-y-3 flex-1 overflow-y-auto">
            {recentActivity.slice(0, 8).map((item) => {
              const info = ACTIVITY_ICONS[item.type] ?? { icon: '📋', color: 'bg-slate-400/10 text-slate-400' };
              return (
                <div key={item.id} className="flex items-start gap-2.5">
                  <span className={cn('w-7 h-7 rounded-lg flex items-center justify-center text-sm shrink-0 mt-0.5', info.color)}>
                    {info.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[rgb(var(--text-primary))] leading-snug">{item.description}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[10px] text-[rgb(var(--text-muted))]">{item.actor}</span>
                      <span className="text-[10px] text-[rgb(var(--text-muted))]">·</span>
                      <span className="text-[10px] text-[rgb(var(--text-muted))]">{formatRelative(item.timestamp)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Active Games */}
      <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[rgb(var(--border-color))]">
          <div>
            <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Active Games</h3>
            <p className="text-xs text-[rgb(var(--text-secondary))]">Quick view of live games</p>
          </div>
          <Link
            href="/games/repository"
            className="flex items-center gap-1 text-xs text-[rgb(var(--accent))] hover:opacity-80 transition-opacity"
          >
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[rgb(var(--border-color))]">
                <th className="text-left px-5 py-3 text-xs font-medium text-[rgb(var(--text-secondary))] whitespace-nowrap">Game</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-secondary))] whitespace-nowrap">Provider</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-secondary))] whitespace-nowrap">Category</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-secondary))] whitespace-nowrap">RTP</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-secondary))] whitespace-nowrap">Version</th>
              </tr>
            </thead>
            <tbody>
              {topGames.map((game) => (
                <tr key={game.id} className="border-b border-[rgb(var(--border-color))] last:border-0 hover:bg-[rgb(var(--surface-elevated))] transition-colors group">
                  <td className="px-5 py-3">
                    <Link href={`/games/repository/${game.id}`} className="flex items-center gap-3">
                      <img src={game.thumbnail} alt={game.metadata.title} className="w-9 h-7 rounded object-cover shrink-0" />
                      <span className="font-medium text-[rgb(var(--text-primary))] group-hover:text-[rgb(var(--accent))] transition-colors">{game.metadata.title}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[rgb(var(--text-secondary))]">{game.provider}</td>
                  <td className="px-4 py-3">
                    <span className="capitalize text-[rgb(var(--text-secondary))]">{game.category}</span>
                  </td>
                  <td className="px-4 py-3 text-[rgb(var(--text-primary))] font-mono text-xs">{game.metadata.rtp.toFixed(2)}%</td>
                  <td className="px-4 py-3 text-[rgb(var(--text-muted))] font-mono text-xs">{game.artifact.version}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
