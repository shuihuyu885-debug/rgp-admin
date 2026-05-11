'use client';

import React from 'react';
import { DashboardFilterProvider } from './FilterContext';
import { FilterBar } from './FilterBar';
import { KpiOverview } from './sections/KpiOverview';
import { DeviceDistribution } from './sections/DeviceDistribution';
import { HourlyActivity } from './sections/HourlyActivity';
import { NewVsReturning } from './sections/NewVsReturning';
import { SessionFrequency } from './sections/SessionFrequency';
import { TopGamesCard } from './sections/TopGamesCard';
import { CategoryBreakdown } from './sections/CategoryBreakdown';
import { TopMarkets } from './sections/TopMarkets';
import { InsightsList } from './sections/InsightsList';

function SectionHeader({ kicker, title, description }: { kicker: string; title: string; description: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[rgb(var(--accent))] font-semibold mb-1">{kicker}</div>
        <h2 className="text-base font-semibold text-[rgb(var(--text-primary))]">{title}</h2>
      </div>
      <p className="text-xs text-[rgb(var(--text-secondary))] max-w-md text-right hidden md:block">{description}</p>
    </div>
  );
}

export function OperatorDashboard() {
  return (
    <DashboardFilterProvider>
      <div className="space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Performance Dashboard</h1>
            <p className="text-sm text-[rgb(var(--text-secondary))] mt-1 max-w-2xl">
              Monitor platform performance, player behaviour, and content trends across operators, markets, and game categories.
            </p>
          </div>
          <div className="text-[11px] text-[rgb(var(--text-muted))]">
            Last updated <span className="text-[rgb(var(--text-secondary))]">just now</span>
          </div>
        </header>

        <div className="sticky top-14 z-20 -mx-6 px-6 py-2 bg-[rgb(var(--bg))]/85 backdrop-blur-md">
          <FilterBar />
        </div>

        <section className="space-y-4">
          <SectionHeader
            kicker="01 · Overview"
            title="Headline KPIs"
            description="Four metrics that summarise platform health for the selected period."
          />
          <KpiOverview />
        </section>

        <section className="space-y-4">
          <SectionHeader
            kicker="02 · Engagement"
            title="How players use the platform"
            description="Where, when, and how often players engage — the behavioural picture behind the headline numbers."
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <DeviceDistribution />
            <HourlyActivity />
            <NewVsReturning />
            <SessionFrequency />
          </div>
        </section>

        <section className="space-y-4">
          <SectionHeader
            kicker="03 · Content"
            title="Game and market performance"
            description="Which titles, categories, and markets are driving wager volume right now."
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <TopGamesCard metric="wager" />
            <TopGamesCard metric="players" />
            <CategoryBreakdown />
            <TopMarkets />
          </div>
        </section>

        <section className="space-y-4">
          <SectionHeader
            kicker="04 · Insights"
            title="Things worth your attention"
            description="Auto-surfaced observations and anomalies based on the current filter set."
          />
          <InsightsList />
        </section>
      </div>
    </DashboardFilterProvider>
  );
}
