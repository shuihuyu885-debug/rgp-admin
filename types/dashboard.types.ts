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

export interface DashboardData {
  kpis: KPIStat[];
  gameDistribution: GameDistributionPoint[];
  providerStats: ProviderStat[];
  activeGamesTimeline: TimeSeriesPoint[];
  recentActivity: ActivityItem[];
}
