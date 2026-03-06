import type { Game, GameStatus, GameCategory } from '@/types/game.types';

const PROVIDERS = [
  { id: 'pp', name: 'Pragmatic Play' },
  { id: 'ne', name: 'NetEnt' },
  { id: 'ev', name: 'Evolution Gaming' },
  { id: 'pt', name: 'Playtech' },
  { id: 'igt', name: 'IGT' },
  { id: 'mg', name: 'Microgaming' },
  { id: 'png', name: "Play'n GO" },
  { id: 'hg', name: 'Hacksaw Gaming' },
];

function makeGame(
  id: string,
  title: string,
  category: GameCategory,
  providerIdx: number,
  status: GameStatus,
  rtp: number,
  hasBonus = true,
  volatility: 'low' | 'medium' | 'high' = 'medium'
): Game {
  const provider = PROVIDERS[providerIdx % PROVIDERS.length];
  const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const seed = parseInt(id, 16) % 1000 || parseInt(id) || 42;
  return {
    id,
    slug,
    status,
    category,
    provider: provider.name,
    providerId: provider.id,
    thumbnail: `https://picsum.photos/seed/${slug}/400/280`,
    backgroundImage: `https://picsum.photos/seed/${slug}-bg/1920/1080`,
    artifact: {
      id: `art-${id}`,
      type: 'html5',
      groupId: `com.${provider.id}.games`,
      artifactId: slug,
      version: `2.${seed % 10}.${seed % 5}`,
      url: `https://cdn.rgp.io/games/${slug}/index.html`,
      checksum: `sha256:${Array.from({ length: 8 }, (_, i) => ((seed + i) * 37).toString(16).padStart(2, '0')).join('')}`,
      uploadedAt: '2024-11-15T10:30:00Z',
      sizeKb: 800 + (seed % 3000),
      verified: status !== 'draft',
    },
    metadata: {
      title,
      description: `${title} is an exciting ${category} game from ${provider.name} featuring stunning graphics and immersive gameplay. Experience the thrill of winning with innovative mechanics and a unique visual style.`,
      shortDescription: `${category.charAt(0).toUpperCase() + category.slice(1)} game by ${provider.name}`,
      tags: [category, volatility + '-volatility', hasBonus ? 'bonus-game' : 'no-bonus', provider.id],
      releaseDate: `202${3 - (seed % 3)}-${String((seed % 12) + 1).padStart(2, '0')}-01`,
      lastUpdated: '2025-01-20T14:00:00Z',
      minBet: 0.1 + (seed % 10) * 0.1,
      maxBet: 100 + (seed % 500),
      rtp,
      volatility,
      paylines: category === 'slots' ? [10, 20, 25, 40, 50][seed % 5] : undefined,
      reels: category === 'slots' ? [3, 5, 6][seed % 3] : undefined,
      languages: ['en', 'es', 'de', 'fr', 'pt'].slice(0, 2 + (seed % 4)),
      currencies: ['USD', 'EUR', 'GBP', 'CAD'].slice(0, 2 + (seed % 3)),
    },
    properties: {
      hasBonus,
      hasFreeSpins: hasBonus && seed % 2 === 0,
      hasMegaways: seed % 5 === 0,
      hasBuyFeature: seed % 3 === 0,
      hasAutoplay: true,
      hasTurboMode: seed % 2 === 0,
      mobileOptimized: true,
      maxMultiplier: [100, 500, 1000, 5000, 10000][seed % 5],
      minCoins: 1,
      maxCoins: 10,
    },
    consoleBridge: {
      enabled: status === 'active',
      endpoint: `wss://console.rgp.io/bridge/${slug}`,
      authToken: `rgp_tok_${Array.from({ length: 16 }, (_, i) => ((seed + i * 13) % 36).toString(36)).join('')}`,
      heartbeatInterval: 30,
      reconnectAttempts: 3,
      features: ['analytics', 'debug-mode', 'live-config'].filter((_, i) => (seed + i) % 2 === 0),
      lastConnected: status === 'active' ? '2025-01-20T08:15:00Z' : undefined,
    },
    createdAt: `202${3 - (seed % 2)}-${String((seed % 12) + 1).padStart(2, '0')}-${String((seed % 28) + 1).padStart(2, '0')}T00:00:00Z`,
    updatedAt: '2025-01-20T14:00:00Z',
    publishedAt: status === 'active' ? `202${3 - (seed % 2)}-${String((seed % 12) + 1).padStart(2, '0')}-15T00:00:00Z` : undefined,
  };
}

export const MOCK_GAMES: Game[] = [
  makeGame('001', 'Wild Fortune', 'slots', 0, 'active', 96.5, true, 'high'),
  makeGame('002', 'Aztec Riches', 'slots', 0, 'active', 95.8, true, 'medium'),
  makeGame('003', 'Diamond Strike', 'slots', 1, 'active', 96.74, true, 'medium'),
  makeGame('004', 'Blackjack Pro', 'table', 2, 'active', 99.5, false, 'low'),
  makeGame('005', 'Lightning Roulette', 'live', 2, 'active', 97.3, false, 'medium'),
  makeGame('006', 'Gold Rush Bonanza', 'slots', 0, 'active', 96.5, true, 'high'),
  makeGame('007', 'Mega Moolah', 'slots', 5, 'active', 88.12, true, 'medium'),
  makeGame('008', 'Book of Dead', 'slots', 6, 'active', 96.21, true, 'high'),
  makeGame('009', 'Starburst', 'slots', 1, 'active', 96.1, false, 'low'),
  makeGame('010', 'Gonzo Quest', 'slots', 1, 'active', 95.97, true, 'medium'),
  makeGame('011', 'Buffalo King', 'slots', 0, 'active', 96.06, true, 'high'),
  makeGame('012', 'Sweet Bonanza', 'slots', 0, 'active', 96.51, true, 'medium'),
  makeGame('013', 'Reactoonz', 'slots', 6, 'active', 96.51, true, 'high'),
  makeGame('014', 'Aviator', 'crash', 3, 'active', 97.0, false, 'medium'),
  makeGame('015', 'JetX', 'crash', 7, 'active', 97.0, false, 'medium'),
  makeGame('016', 'Baccarat Classic', 'table', 2, 'active', 98.76, false, 'low'),
  makeGame('017', 'Teen Patti', 'table', 3, 'active', 97.5, false, 'medium'),
  makeGame('018', 'Crazy Time', 'live', 2, 'active', 96.08, true, 'high'),
  makeGame('019', 'Mega Ball', 'live', 2, 'active', 95.4, false, 'medium'),
  makeGame('020', 'Virtual Football', 'virtual', 4, 'active', 95.0, false, 'medium'),
  makeGame('021', 'Keno 80', 'lottery', 4, 'active', 92.0, false, 'low'),
  makeGame('022', 'Dragon Tiger', 'live', 2, 'active', 96.72, false, 'medium'),
  makeGame('023', 'Buffalo Blitz', 'slots', 3, 'active', 95.96, true, 'high'),
  makeGame('024', 'Age of Gods', 'slots', 3, 'active', 95.02, true, 'medium'),
  makeGame('025', 'Fruit Fiesta', 'slots', 5, 'active', 95.5, true, 'low'),
  makeGame('026', 'Thunderstruck II', 'slots', 5, 'active', 96.65, true, 'medium'),
  makeGame('027', 'Immortal Romance', 'slots', 5, 'active', 96.86, true, 'high'),
  makeGame('028', 'Spaceman', 'crash', 0, 'active', 96.0, false, 'medium'),
  makeGame('029', 'Big Bad Wolf', 'slots', 6, 'active', 97.34, true, 'medium'),
  makeGame('030', 'Honey Trap', 'slots', 7, 'active', 96.0, true, 'high'),
  makeGame('031', 'Chaos Crew', 'slots', 7, 'active', 96.0, true, 'medium'),
  makeGame('032', 'Push Gaming Joker', 'slots', 7, 'inactive', 96.5, true, 'medium'),
  makeGame('033', 'Fire Joker', 'slots', 6, 'draft', 96.0, false, 'low'),
  makeGame('034', 'European Roulette', 'table', 1, 'active', 97.3, false, 'low'),
  makeGame('035', 'Three Card Poker', 'table', 3, 'active', 97.99, false, 'low'),
  makeGame('036', 'Virtual Horse Racing', 'virtual', 4, 'active', 95.0, false, 'medium'),
  makeGame('037', 'Keno Blast', 'lottery', 4, 'inactive', 91.0, false, 'low'),
  makeGame('038', 'Monopoly Big Baller', 'live', 2, 'active', 96.23, true, 'high'),
  makeGame('039', 'Gates of Olympus', 'slots', 0, 'active', 96.5, true, 'high'),
  makeGame('040', 'Legacy Vault', 'slots', 6, 'deprecated', 94.0, true, 'medium'),
];

export function getGameById(id: string): Game | undefined {
  return MOCK_GAMES.find((g) => g.id === id);
}

export function searchGames(
  query: string,
  filters: { status?: string[]; category?: string[]; provider?: string[] } = {}
): Game[] {
  let result = MOCK_GAMES;
  if (query) {
    const q = query.toLowerCase();
    result = result.filter(
      (g) =>
        g.metadata.title.toLowerCase().includes(q) ||
        g.provider.toLowerCase().includes(q) ||
        g.slug.includes(q)
    );
  }
  if (filters.status?.length) {
    result = result.filter((g) => filters.status!.includes(g.status));
  }
  if (filters.category?.length) {
    result = result.filter((g) => filters.category!.includes(g.category));
  }
  if (filters.provider?.length) {
    result = result.filter((g) => filters.provider!.includes(g.provider));
  }
  return result;
}

export function paginateGames(games: Game[], page = 1, pageSize = 20) {
  const total = games.length;
  const totalPages = Math.ceil(total / pageSize);
  const data = games.slice((page - 1) * pageSize, page * pageSize);
  return { data, total, totalPages, page, pageSize };
}

export const GAME_STATS = {
  total: MOCK_GAMES.length,
  active: MOCK_GAMES.filter((g) => g.status === 'active').length,
  inactive: MOCK_GAMES.filter((g) => g.status === 'inactive').length,
  draft: MOCK_GAMES.filter((g) => g.status === 'draft').length,
  deprecated: MOCK_GAMES.filter((g) => g.status === 'deprecated').length,
};
