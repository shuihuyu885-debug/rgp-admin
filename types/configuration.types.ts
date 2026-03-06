export type JackpotTier = 'grand' | 'major' | 'minor' | 'mini';
export type JackpotContributionType = 'percentage' | 'fixed';

export interface JackpotProgressive {
  id: string;
  tier: JackpotTier;
  name: string;
  referenceId: string;
  externalGameKey: string;
  seedAmount: number;
  currentAmount: number;
  contributionType: JackpotContributionType;
  contributionValue: number;
  maxCap?: number;
  resetOnWin: boolean;
  isActive: boolean;
  lastWonAt?: string;
  lastWonAmount?: number;
}

export interface ProviderGameConfiguration {
  providerId: string;
  providerGameId: string;
  selectedVersion: string;
  availableVersions: string[];
  realModeEnabled: boolean;
  demoModeEnabled: boolean;
  customParameters: Array<{ key: string; value: string; type: 'string' | 'number' | 'boolean' }>;
}

export interface GameConfiguration {
  id: string;
  gameId: string;
  gameName: string;
  name: string;
  description: string;
  isDefault: boolean;
  progressiveJackpots: JackpotProgressive[];
  providerConfig: ProviderGameConfiguration;
  createdAt: string;
  updatedAt: string;
  updatedBy: string;
}
