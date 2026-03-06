import type { Provider, ProviderGame } from '@/types/provider.types';

export const MOCK_PROVIDERS: Provider[] = [
  {
    id: 'pp', name: 'Pragmatic Play', slug: 'pragmatic-play',
    apiEndpoint: 'https://api.pragmaticplay.com/v3',
    status: 'active', totalGames: 250, activeGames: 218,
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'BRL', 'CAD'],
    supportedLocales: ['en', 'es', 'pt', 'de', 'fr'],
    integrationDate: '2022-03-15', contact: 'integration@pragmaticplay.com',
  },
  {
    id: 'ne', name: 'NetEnt', slug: 'netent',
    apiEndpoint: 'https://api.netent.com/v2',
    status: 'active', totalGames: 180, activeGames: 162,
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'SEK'],
    supportedLocales: ['en', 'sv', 'de', 'fi'],
    integrationDate: '2021-09-01', contact: 'partners@netent.com',
  },
  {
    id: 'ev', name: 'Evolution Gaming', slug: 'evolution',
    apiEndpoint: 'https://api.evolutiongaming.com/v1',
    status: 'active', totalGames: 95, activeGames: 91,
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'CAD', 'AUD'],
    supportedLocales: ['en', 'de', 'fr', 'it', 'ru'],
    integrationDate: '2022-01-10', contact: 'tech@evolutiongaming.com',
  },
  {
    id: 'pt', name: 'Playtech', slug: 'playtech',
    apiEndpoint: 'https://api.playtech.com/v4',
    status: 'active', totalGames: 300, activeGames: 274,
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'HKD'],
    supportedLocales: ['en', 'zh', 'ja', 'ko', 'de'],
    integrationDate: '2021-06-20', contact: 'integrations@playtech.com',
  },
  {
    id: 'igt', name: 'IGT', slug: 'igt',
    apiEndpoint: 'https://api.igt.com/casino/v2',
    status: 'maintenance', totalGames: 200, activeGames: 156,
    supportedCurrencies: ['USD', 'EUR', 'CAD'],
    supportedLocales: ['en', 'es', 'fr'],
    integrationDate: '2023-02-14', contact: 'partners@igt.com',
  },
  {
    id: 'mg', name: 'Microgaming', slug: 'microgaming',
    apiEndpoint: 'https://api.microgaming.com/v3',
    status: 'active', totalGames: 400, activeGames: 380,
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'AUD', 'CAD'],
    supportedLocales: ['en', 'de', 'es', 'fr', 'it'],
    integrationDate: '2020-11-05', contact: 'ops@microgaming.com',
  },
  {
    id: 'png', name: "Play'n GO", slug: 'playngo',
    apiEndpoint: 'https://api.playngo.com/v2',
    status: 'active', totalGames: 140, activeGames: 125,
    supportedCurrencies: ['USD', 'EUR', 'SEK', 'NOK'],
    supportedLocales: ['en', 'sv', 'de', 'fi', 'no'],
    integrationDate: '2022-07-18', contact: 'integration@playngo.com',
  },
  {
    id: 'hg', name: 'Hacksaw Gaming', slug: 'hacksaw',
    apiEndpoint: 'https://api.hacksawgaming.com/v1',
    status: 'active', totalGames: 80, activeGames: 74,
    supportedCurrencies: ['USD', 'EUR', 'GBP'],
    supportedLocales: ['en', 'de', 'sv'],
    integrationDate: '2023-08-30', contact: 'dev@hacksawgaming.com',
  },
];

export const MOCK_PROVIDER_GAMES: ProviderGame[] = [
  { id: 'pg-001', providerId: 'pp', externalId: 'PP-WILD-001', name: 'Wild Fortune', category: 'slots', availableVersions: ['2.3.1', '2.2.0', '2.1.5'], latestVersion: '2.3.1', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/wild-fortune/80/60' },
  { id: 'pg-002', providerId: 'pp', externalId: 'PP-AZTEC-002', name: 'Aztec Riches', category: 'slots', availableVersions: ['1.8.2', '1.7.0'], latestVersion: '1.8.2', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/aztec-riches/80/60' },
  { id: 'pg-003', providerId: 'ne', externalId: 'NE-STAR-001', name: 'Starburst', category: 'slots', availableVersions: ['4.1.0', '4.0.3', '3.9.1'], latestVersion: '4.1.0', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/starburst/80/60' },
  { id: 'pg-004', providerId: 'ne', externalId: 'NE-GONZO-001', name: 'Gonzo Quest', category: 'slots', availableVersions: ['3.2.0', '3.1.5', '3.0.0'], latestVersion: '3.2.0', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/gonzo-quest/80/60' },
  { id: 'pg-005', providerId: 'ev', externalId: 'EV-LR-001', name: 'Lightning Roulette', category: 'live', availableVersions: ['5.0.1', '4.9.0'], latestVersion: '5.0.1', realModeEnabled: true, demoModeEnabled: false, thumbnail: 'https://picsum.photos/seed/lightning-roulette/80/60' },
  { id: 'pg-006', providerId: 'ev', externalId: 'EV-CT-001', name: 'Crazy Time', category: 'live', availableVersions: ['2.1.0', '2.0.5'], latestVersion: '2.1.0', realModeEnabled: true, demoModeEnabled: false, thumbnail: 'https://picsum.photos/seed/crazy-time/80/60' },
  { id: 'pg-007', providerId: 'pt', externalId: 'PT-AGE-001', name: 'Age of Gods', category: 'slots', availableVersions: ['6.3.0', '6.2.1', '6.1.0'], latestVersion: '6.3.0', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/age-of-gods/80/60' },
  { id: 'pg-008', providerId: 'mg', externalId: 'MG-MEGA-001', name: 'Mega Moolah', category: 'slots', availableVersions: ['3.0.2', '3.0.1', '2.9.5'], latestVersion: '3.0.2', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/mega-moolah/80/60' },
  { id: 'pg-009', providerId: 'png', externalId: 'PNG-BOD-001', name: 'Book of Dead', category: 'slots', availableVersions: ['5.2.0', '5.1.3'], latestVersion: '5.2.0', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/book-of-dead/80/60' },
  { id: 'pg-010', providerId: 'hg', externalId: 'HG-JX-001', name: 'JetX', category: 'crash', availableVersions: ['1.5.0', '1.4.2'], latestVersion: '1.5.0', realModeEnabled: true, demoModeEnabled: true, thumbnail: 'https://picsum.photos/seed/jetx/80/60' },
];

export function getProviderById(id: string): Provider | undefined {
  return MOCK_PROVIDERS.find((p) => p.id === id);
}

export function getProviderGames(providerId: string): ProviderGame[] {
  return MOCK_PROVIDER_GAMES.filter((g) => g.providerId === providerId);
}
