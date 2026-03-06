export const APP_NAME = 'RGP Admin';
export const APP_VERSION = '2.4.1';

export const GAME_CATEGORIES = [
  { value: 'slots', label: 'Slots', color: '#60a5fa' },
  { value: 'table', label: 'Table Games', color: '#34d399' },
  { value: 'live', label: 'Live Casino', color: '#f472b6' },
  { value: 'crash', label: 'Crash Games', color: '#fb923c' },
  { value: 'virtual', label: 'Virtual Sports', color: '#a78bfa' },
  { value: 'lottery', label: 'Lottery', color: '#fbbf24' },
] as const;

export const GAME_STATUSES = [
  { value: 'active', label: 'Active', color: 'emerald' },
  { value: 'inactive', label: 'Inactive', color: 'slate' },
  { value: 'draft', label: 'Draft', color: 'amber' },
  { value: 'deprecated', label: 'Deprecated', color: 'rose' },
] as const;

export const JACKPOT_TIERS = [
  { value: 'grand', label: 'Grand', color: '#f59e0b', bg: '#fef3c7' },
  { value: 'major', label: 'Major', color: '#6366f1', bg: '#ede9fe' },
  { value: 'minor', label: 'Minor', color: '#3b82f6', bg: '#dbeafe' },
  { value: 'mini', label: 'Mini', color: '#10b981', bg: '#d1fae5' },
] as const;

export const USER_ROLES = [
  { value: 'super-admin', label: 'Super Admin', color: 'rose' },
  { value: 'admin', label: 'Admin', color: 'orange' },
  { value: 'operator', label: 'Operator', color: 'blue' },
  { value: 'content-manager', label: 'Content Manager', color: 'emerald' },
  { value: 'viewer', label: 'Viewer', color: 'slate' },
] as const;

export const PROVIDER_NAMES = [
  'Pragmatic Play',
  'NetEnt',
  'Evolution Gaming',
  'Playtech',
  'IGT',
  'Microgaming',
  "Play'n GO",
  'Hacksaw Gaming',
] as const;

export const WEBSITE_STATUSES = [
  { value: 'live', label: 'Live', color: 'emerald' },
  { value: 'staging', label: 'Staging', color: 'blue' },
  { value: 'maintenance', label: 'Maintenance', color: 'amber' },
  { value: 'offline', label: 'Offline', color: 'slate' },
] as const;

export const PERMISSIONS_RESOURCES = [
  'games', 'configurations', 'resources', 'websites', 'users', 'providers', 'settings',
] as const;

export const PERMISSIONS_ACTIONS = ['read', 'write', 'delete', 'publish'] as const;

export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'LayoutDashboard',
  },
  {
    id: 'games',
    label: 'Games',
    icon: 'Gamepad2',
    children: [
      { id: 'repository', label: 'Repository', href: '/games/repository', icon: 'Library' },
      { id: 'providers', label: 'Providers', href: '/games/providers', icon: 'Boxes' },
    ],
  },
  {
    id: 'configurations',
    label: 'Configurations',
    href: '/configurations',
    icon: 'Settings2',
  },
  {
    id: 'layout-feeds',
    label: 'Layout Feeds',
    href: '/layout-feeds',
    icon: 'LayoutTemplate',
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/resources',
    icon: 'FolderOpen',
  },
  {
    id: 'websites',
    label: 'Websites',
    href: '/websites',
    icon: 'Globe',
  },
  {
    id: 'users',
    label: 'User Management',
    href: '/users',
    icon: 'Users',
  },
] as const;
