export type GameStatus = 'active' | 'inactive' | 'draft' | 'deprecated';
export type GameCategory = 'slots' | 'table' | 'live' | 'crash' | 'virtual' | 'lottery';
export type ArtifactType = 'html5' | 'native' | 'server-side';
export type Volatility = 'low' | 'medium' | 'high';

export interface GameArtifact {
  id: string;
  type: ArtifactType;
  groupId: string;
  artifactId: string;
  version: string;
  url: string;
  checksum: string;
  uploadedAt: string;
  sizeKb: number;
  verified: boolean;
}

export interface GameMetadata {
  title: string;
  description: string;
  shortDescription: string;
  tags: string[];
  releaseDate: string;
  lastUpdated: string;
  minBet: number;
  maxBet: number;
  rtp: number;
  volatility: Volatility;
  paylines?: number;
  reels?: number;
  languages: string[];
  currencies: string[];
}

export interface GameProperties {
  hasBonus: boolean;
  hasFreeSpins: boolean;
  hasMegaways: boolean;
  hasBuyFeature: boolean;
  hasAutoplay: boolean;
  hasTurboMode: boolean;
  mobileOptimized: boolean;
  maxMultiplier: number;
  minCoins: number;
  maxCoins: number;
}

export interface ConsoleBridgeConfig {
  enabled: boolean;
  endpoint: string;
  authToken: string;
  heartbeatInterval: number;
  reconnectAttempts: number;
  features: string[];
  lastConnected?: string;
}

export interface Game {
  id: string;
  slug: string;
  status: GameStatus;
  category: GameCategory;
  provider: string;
  providerId: string;
  thumbnail: string;
  backgroundImage: string;
  artifact: GameArtifact;
  metadata: GameMetadata;
  properties: GameProperties;
  consoleBridge: ConsoleBridgeConfig;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}
