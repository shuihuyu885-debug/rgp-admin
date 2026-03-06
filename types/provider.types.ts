export interface Provider {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  apiEndpoint: string;
  status: 'active' | 'inactive' | 'maintenance';
  totalGames: number;
  activeGames: number;
  supportedCurrencies: string[];
  supportedLocales: string[];
  integrationDate: string;
  contact: string;
}

export interface ProviderGame {
  id: string;
  providerId: string;
  externalId: string;
  name: string;
  category: string;
  availableVersions: string[];
  latestVersion: string;
  realModeEnabled: boolean;
  demoModeEnabled: boolean;
  thumbnail: string;
}
