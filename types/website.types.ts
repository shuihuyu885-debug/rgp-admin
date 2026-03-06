export type WebsiteStatus = 'live' | 'staging' | 'maintenance' | 'offline';

export interface Operator {
  id: string;
  name: string;
  licenseNumber: string;
  jurisdiction: string;
  contactEmail: string;
  accountManager: string;
}

export interface Website {
  id: string;
  domain: string;
  displayName: string;
  status: WebsiteStatus;
  operator: Operator;
  enabledGames: string[];
  featuredGames: string[];
  theme: 'dark' | 'light' | 'custom';
  currency: string;
  locale: string;
  createdAt: string;
  lastDeployedAt?: string;
  monthlyActiveUsers: number;
  totalWagered: number;
}
