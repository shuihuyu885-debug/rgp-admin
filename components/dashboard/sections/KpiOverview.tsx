'use client';

import React from 'react';
import { ANALYTICS_DASHBOARD } from '@/data/analytics.data';
import { useDashboardFilters } from '../FilterContext';
import { KpiCard } from '../KpiCard';

export function KpiOverview() {
  const { filters } = useDashboardFilters();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {ANALYTICS_DASHBOARD.kpis.map((kpi) => (
        <KpiCard key={kpi.id} kpi={kpi} showCompare={filters.compare} />
      ))}
    </div>
  );
}
