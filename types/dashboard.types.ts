export interface KPIStat {
  label: string;
  value: number | string;
  change: number;
  changeDirection: 'up' | 'down' | 'neutral';
  unit?: string;
  icon: string;
  color: string;
}

export interface GameDistributionPoint {
  category: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ProviderStat {
  provider: string;
  activeGames: number;
  totalGames: number;
  color: string;
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
  label?: string;
}

export interface ActivityItem {
  id: string;
  type: 'game_published' | 'config_changed' | 'user_added' | 'website_deployed' | 'game_updated' | 'resource_uploaded';
  description: string;
  actor: string;
  actorAvatar?: string;
  timestamp: string;
  metadata?: Record<string, string>;
}

export type Market = 'all' | 'UK' | 'US';
export type DateRangeKey = '7d' | '30d' | 'qtd' | 'custom';
export type GameCategoryFilter = 'all' | 'slots' | 'live' | 'table' | 'instant';
export type DayTypeFilter = 'all' | 'weekday' | 'weekend';

export interface DashboardFilters {
  dateRange: DateRangeKey;
  market: Market;
  operator: string;
  category: GameCategoryFilter;
  compare: boolean;
}

export interface AnalyticsKpi {
  id: 'activation' | 'wager' | 'players' | 'session';
  label: string;
  value: number;
  unit?: 'currency' | 'percent' | 'duration' | 'count';
  change: number;
  changeDirection: 'up' | 'down' | 'neutral';
  trend: number[];
  description: string;
  icon: string;
  color: string;
}

export interface DeviceBreakdown {
  market: 'UK' | 'US';
  smartphoneIos: number;
  smartphoneAndroid: number;
  desktop: number;
  tablet: number;
  insight: string;
}

export interface HourlyActivityPoint {
  hour: number;
  uk: number;
  us: number;
  weekday: number;
  weekend: number;
}

export interface NewVsReturningPoint {
  label: string;
  newPlayers: number;
  returning: number;
}

export interface SessionFrequencyBucket {
  bucket: string;
  share: number;
}

export interface TopGameRow {
  rank: number;
  title: string;
  category: 'slots' | 'live' | 'table' | 'instant';
  provider: string;
  wager: number;
  players: number;
  changePct: number;
}

export interface CategoryWagerSlice {
  category: string;
  wager: number;
  share: number;
  color: string;
}

export interface MarketRow {
  market: string;
  flag: string;
  wager: number;
  players: number;
  growthPct: number;
}

export interface InsightItem {
  id: string;
  severity: 'info' | 'positive' | 'warning' | 'opportunity';
  title: string;
  detail: string;
  related?: 'device' | 'hourly' | 'category' | 'topGames' | 'newReturning' | 'markets';
}

export interface AnalyticsDashboardData {
  kpis: AnalyticsKpi[];
  devices: DeviceBreakdown[];
  hourly: HourlyActivityPoint[];
  newVsReturning: NewVsReturningPoint[];
  sessionFrequency: {
    average: number;
    distribution: SessionFrequencyBucket[];
  };
  topGamesByWager: TopGameRow[];
  topGamesByPlayers: TopGameRow[];
  categoryBreakdown: CategoryWagerSlice[];
  topMarkets: MarketRow[];
  insights: InsightItem[];
}

export interface DashboardData {
  kpis: KPIStat[];
  gameDistribution: GameDistributionPoint[];
  providerStats: ProviderStat[];
  activeGamesTimeline: TimeSeriesPoint[];
  recentActivity: ActivityItem[];
}
