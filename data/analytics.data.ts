import type {
  AnalyticsDashboardData,
  HourlyActivityPoint,
  TopGameRow,
} from '@/types/dashboard.types';

const sparkline = (base: number, length = 14, jitter = 0.08): number[] => {
  const out: number[] = [];
  let v = base * (1 - jitter);
  for (let i = 0; i < length; i++) {
    const drift = (Math.sin(i * 0.7) + Math.cos(i * 0.4)) * jitter * 0.5;
    const noise = (((i * 9301 + 49297) % 233280) / 233280 - 0.5) * jitter * 0.6;
    v = base * (1 + drift + noise + (i / length) * jitter * 0.6);
    out.push(Math.max(0, Math.round(v * 100) / 100));
  }
  return out;
};

const HOURLY: HourlyActivityPoint[] = [
  { hour: 0, uk: 78, us: 64, weekday: 70, weekend: 84 },
  { hour: 1, uk: 88, us: 72, weekday: 80, weekend: 92 },
  { hour: 2, uk: 84, us: 68, weekday: 76, weekend: 88 },
  { hour: 3, uk: 52, us: 44, weekday: 46, weekend: 58 },
  { hour: 4, uk: 28, us: 22, weekday: 24, weekend: 32 },
  { hour: 5, uk: 18, us: 14, weekday: 14, weekend: 22 },
  { hour: 6, uk: 16, us: 18, weekday: 16, weekend: 18 },
  { hour: 7, uk: 22, us: 28, weekday: 26, weekend: 24 },
  { hour: 8, uk: 38, us: 36, weekday: 40, weekend: 34 },
  { hour: 9, uk: 44, us: 40, weekday: 46, weekend: 38 },
  { hour: 10, uk: 46, us: 44, weekday: 48, weekend: 44 },
  { hour: 11, uk: 48, us: 46, weekday: 48, weekend: 46 },
  { hour: 12, uk: 50, us: 50, weekday: 50, weekend: 52 },
  { hour: 13, uk: 52, us: 52, weekday: 52, weekend: 54 },
  { hour: 14, uk: 58, us: 58, weekday: 58, weekend: 62 },
  { hour: 15, uk: 62, us: 62, weekday: 62, weekend: 66 },
  { hour: 16, uk: 70, us: 68, weekday: 70, weekend: 74 },
  { hour: 17, uk: 74, us: 72, weekday: 74, weekend: 78 },
  { hour: 18, uk: 78, us: 76, weekday: 78, weekend: 82 },
  { hour: 19, uk: 82, us: 80, weekday: 82, weekend: 86 },
  { hour: 20, uk: 96, us: 92, weekday: 94, weekend: 100 },
  { hour: 21, uk: 100, us: 96, weekday: 96, weekend: 100 },
  { hour: 22, uk: 88, us: 84, weekday: 86, weekend: 92 },
  { hour: 23, uk: 92, us: 88, weekday: 90, weekend: 96 },
];

const TOP_GAMES_BY_WAGER: TopGameRow[] = [
  { rank: 1, title: 'Gates of Olympus', category: 'slots', provider: 'Pragmatic Play', wager: 4_820_000, players: 38_400, changePct: 14.6 },
  { rank: 2, title: 'Sweet Bonanza', category: 'slots', provider: 'Pragmatic Play', wager: 3_960_000, players: 33_900, changePct: 9.2 },
  { rank: 3, title: 'Starburst', category: 'slots', provider: 'NetEnt', wager: 3_120_000, players: 41_200, changePct: 3.4 },
  { rank: 4, title: 'Lightning Roulette', category: 'live', provider: 'Evolution', wager: 2_870_000, players: 18_700, changePct: 6.8 },
  { rank: 5, title: 'Crazy Time', category: 'live', provider: 'Evolution', wager: 2_640_000, players: 21_300, changePct: 11.5 },
  { rank: 6, title: 'Book of Dead', category: 'slots', provider: "Play'n GO", wager: 2_180_000, players: 27_800, changePct: -2.1 },
  { rank: 7, title: 'Mega Moolah', category: 'slots', provider: 'Microgaming', wager: 1_960_000, players: 15_400, changePct: 4.7 },
  { rank: 8, title: 'Blackjack VIP A', category: 'table', provider: 'Evolution', wager: 1_540_000, players: 6_900, changePct: 5.3 },
  { rank: 9, title: 'Aviator', category: 'instant', provider: 'Spribe', wager: 1_220_000, players: 24_100, changePct: 18.4 },
  { rank: 10, title: 'Wolf Gold', category: 'slots', provider: 'Pragmatic Play', wager: 980_000, players: 12_600, changePct: -5.6 },
];

const TOP_GAMES_BY_PLAYERS: TopGameRow[] = [
  { rank: 1, title: 'Starburst', category: 'slots', provider: 'NetEnt', wager: 3_120_000, players: 41_200, changePct: 3.4 },
  { rank: 2, title: 'Gates of Olympus', category: 'slots', provider: 'Pragmatic Play', wager: 4_820_000, players: 38_400, changePct: 14.6 },
  { rank: 3, title: 'Sweet Bonanza', category: 'slots', provider: 'Pragmatic Play', wager: 3_960_000, players: 33_900, changePct: 9.2 },
  { rank: 4, title: 'Book of Dead', category: 'slots', provider: "Play'n GO", wager: 2_180_000, players: 27_800, changePct: -2.1 },
  { rank: 5, title: 'Aviator', category: 'instant', provider: 'Spribe', wager: 1_220_000, players: 24_100, changePct: 18.4 },
  { rank: 6, title: 'Crazy Time', category: 'live', provider: 'Evolution', wager: 2_640_000, players: 21_300, changePct: 11.5 },
  { rank: 7, title: 'Lightning Roulette', category: 'live', provider: 'Evolution', wager: 2_870_000, players: 18_700, changePct: 6.8 },
  { rank: 8, title: 'Mega Moolah', category: 'slots', provider: 'Microgaming', wager: 1_960_000, players: 15_400, changePct: 4.7 },
  { rank: 9, title: 'Wolf Gold', category: 'slots', provider: 'Pragmatic Play', wager: 980_000, players: 12_600, changePct: -5.6 },
  { rank: 10, title: 'Big Bass Bonanza', category: 'slots', provider: 'Pragmatic Play', wager: 870_000, players: 11_800, changePct: 7.9 },
];

export const ANALYTICS_DASHBOARD: AnalyticsDashboardData = {
  kpis: [
    {
      id: 'activation',
      label: 'Activation Rate',
      value: 42.6,
      unit: 'percent',
      change: 3.4,
      changeDirection: 'up',
      trend: sparkline(40, 14, 0.06),
      description: 'Share of registered users who completed first meaningful gameplay or wager action.',
      icon: 'Sparkles',
      color: '#60a5fa',
    },
    {
      id: 'wager',
      label: 'Total Wager Amount',
      value: 36_900_000,
      unit: 'currency',
      change: 12.1,
      changeDirection: 'up',
      trend: sparkline(34_000_000, 14, 0.07),
      description: 'Total stake placed across selected markets and operators in the active date range.',
      icon: 'TrendingUp',
      color: '#34d399',
    },
    {
      id: 'players',
      label: 'Active Players',
      value: 184_600,
      unit: 'count',
      change: 6.8,
      changeDirection: 'up',
      trend: sparkline(170_000, 14, 0.05),
      description: 'Unique players with at least one wagering action during the selected period.',
      icon: 'Users',
      color: '#a78bfa',
    },
    {
      id: 'session',
      label: 'Avg Session Duration',
      value: 1860,
      unit: 'duration',
      change: -1.4,
      changeDirection: 'down',
      trend: sparkline(1900, 14, 0.05),
      description: 'Mean session length across all activated players in the selected period.',
      icon: 'Clock',
      color: '#fb923c',
    },
  ],

  devices: [
    {
      market: 'UK',
      smartphoneIos: 46,
      smartphoneAndroid: 46,
      desktop: 5,
      tablet: 3,
      insight: 'UK usage is overwhelmingly mobile-first — 92% of activity happens on smartphone.',
    },
    {
      market: 'US',
      smartphoneIos: 35,
      smartphoneAndroid: 35,
      desktop: 27,
      tablet: 3,
      insight: 'US shows significantly higher desktop usage than UK, suggesting different browsing patterns.',
    },
  ],

  hourly: HOURLY,

  newVsReturning: [
    { label: 'Wk -3', newPlayers: 22_800, returning: 138_400 },
    { label: 'Wk -2', newPlayers: 24_600, returning: 142_900 },
    { label: 'Wk -1', newPlayers: 23_900, returning: 147_300 },
    { label: 'This wk', newPlayers: 26_400, returning: 158_200 },
  ],

  sessionFrequency: {
    average: 4.7,
    distribution: [
      { bucket: '1', share: 18 },
      { bucket: '2-3', share: 26 },
      { bucket: '4-6', share: 31 },
      { bucket: '7-10', share: 16 },
      { bucket: '10+', share: 9 },
    ],
  },

  topGamesByWager: TOP_GAMES_BY_WAGER,
  topGamesByPlayers: TOP_GAMES_BY_PLAYERS,

  categoryBreakdown: [
    { category: 'Slots', wager: 22_400_000, share: 60.7, color: '#60a5fa' },
    { category: 'Live Casino', wager: 8_900_000, share: 24.1, color: '#f472b6' },
    { category: 'Table Games', wager: 3_700_000, share: 10.0, color: '#34d399' },
    { category: 'Instant Win', wager: 1_900_000, share: 5.2, color: '#fb923c' },
  ],

  topMarkets: [
    { market: 'United Kingdom', flag: '🇬🇧', wager: 21_600_000, players: 112_400, growthPct: 9.4 },
    { market: 'United States', flag: '🇺🇸', wager: 12_800_000, players: 58_300, growthPct: 14.2 },
    { market: 'Canada', flag: '🇨🇦', wager: 1_640_000, players: 8_400, growthPct: 4.1 },
    { market: 'Ireland', flag: '🇮🇪', wager: 540_000, players: 3_100, growthPct: -2.6 },
    { market: 'Germany', flag: '🇩🇪', wager: 320_000, players: 2_400, growthPct: 6.2 },
  ],

  insights: [
    {
      id: 'ins-001',
      severity: 'info',
      title: 'UK is strongly mobile-first',
      detail: '92% of UK activity happens on smartphone, evenly split between iOS and Android.',
      related: 'device',
    },
    {
      id: 'ins-002',
      severity: 'opportunity',
      title: 'US desktop share is materially higher',
      detail: 'US desktop usage is 27% — over 5x the UK rate. Consider tailoring desktop UX and lobby layouts for US operators.',
      related: 'device',
    },
    {
      id: 'ins-003',
      severity: 'positive',
      title: 'Evening peak after 8pm',
      detail: 'Player activity peaks between 8pm and 2am with the highest concentration after 8pm and a small dip around 10pm.',
      related: 'hourly',
    },
    {
      id: 'ins-004',
      severity: 'info',
      title: 'Slots dominate wager volume',
      detail: 'Slots account for 60.7% of wager value across the selected period — almost as much as all other categories combined.',
      related: 'category',
    },
    {
      id: 'ins-005',
      severity: 'warning',
      title: 'Wolf Gold and Book of Dead trending down',
      detail: 'Two long-tail slots show week-on-week wager drops of -5.6% and -2.1%. Worth reviewing promo placement or scheduling.',
      related: 'topGames',
    },
    {
      id: 'ins-006',
      severity: 'positive',
      title: 'Returning player share is growing',
      detail: 'Returning player share reached 85.7% this week vs 82.5% three weeks ago — repeat engagement is strengthening.',
      related: 'newReturning',
    },
  ],
};
