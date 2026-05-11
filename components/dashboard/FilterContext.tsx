'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { DashboardFilters } from '@/types/dashboard.types';

const DEFAULT_FILTERS: DashboardFilters = {
  dateRange: '30d',
  market: 'all',
  operator: 'all',
  category: 'all',
  compare: true,
};

interface FilterContextValue {
  filters: DashboardFilters;
  setFilter: <K extends keyof DashboardFilters>(key: K, value: DashboardFilters[K]) => void;
  reset: () => void;
  hasActive: boolean;
}

const FilterContext = createContext<FilterContextValue | null>(null);

export function DashboardFilterProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState<DashboardFilters>(DEFAULT_FILTERS);

  const setFilter = useCallback(<K extends keyof DashboardFilters>(key: K, value: DashboardFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const reset = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const hasActive = useMemo(() => {
    return (
      filters.dateRange !== DEFAULT_FILTERS.dateRange ||
      filters.market !== DEFAULT_FILTERS.market ||
      filters.operator !== DEFAULT_FILTERS.operator ||
      filters.category !== DEFAULT_FILTERS.category ||
      filters.compare !== DEFAULT_FILTERS.compare
    );
  }, [filters]);

  const value = useMemo(() => ({ filters, setFilter, reset, hasActive }), [filters, setFilter, reset, hasActive]);

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useDashboardFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useDashboardFilters must be used inside DashboardFilterProvider');
  return ctx;
}
