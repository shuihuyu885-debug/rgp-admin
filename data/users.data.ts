import type { User } from '@/types/user.types';

export const MOCK_USERS: User[] = [
  {
    id: 'usr-001', email: 'superadmin@rgp.io', fullName: 'Alex Thompson',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    role: 'super-admin', status: 'active', mfaEnabled: true,
    lastLoginAt: '2025-01-20T08:15:00Z', createdAt: '2020-01-01T00:00:00Z',
    department: 'Platform Engineering',
    permissions: [
      { resource: 'games', actions: ['read', 'write', 'delete', 'publish'] },
      { resource: 'users', actions: ['read', 'write', 'delete'] },
      { resource: 'configurations', actions: ['read', 'write', 'delete', 'publish'] },
      { resource: 'resources', actions: ['read', 'write', 'delete'] },
      { resource: 'websites', actions: ['read', 'write', 'delete', 'publish'] },
      { resource: 'providers', actions: ['read', 'write', 'delete'] },
      { resource: 'settings', actions: ['read', 'write'] },
    ],
  },
  {
    id: 'usr-002', email: 'admin@rgp.io', fullName: 'Maria Santos',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
    role: 'admin', status: 'active', mfaEnabled: true,
    lastLoginAt: '2025-01-20T09:30:00Z', createdAt: '2021-06-15T00:00:00Z',
    department: 'Operations',
    permissions: [
      { resource: 'games', actions: ['read', 'write', 'publish'] },
      { resource: 'configurations', actions: ['read', 'write', 'publish'] },
      { resource: 'resources', actions: ['read', 'write'] },
      { resource: 'websites', actions: ['read', 'write'] },
      { resource: 'providers', actions: ['read', 'write'] },
    ],
  },
  {
    id: 'usr-003', email: 'operator@royalvegas.com', fullName: 'James Cooper',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
    role: 'operator', status: 'active', mfaEnabled: true,
    lastLoginAt: '2025-01-19T16:45:00Z', createdAt: '2022-03-10T00:00:00Z',
    department: 'Royal Vegas',
    permissions: [
      { resource: 'games', actions: ['read'] },
      { resource: 'configurations', actions: ['read', 'write'] },
      { resource: 'websites', actions: ['read', 'write'] },
    ],
  },
  {
    id: 'usr-004', email: 'content@rgp.io', fullName: 'Sophie Williams',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sophie',
    role: 'content-manager', status: 'active', mfaEnabled: false,
    lastLoginAt: '2025-01-20T11:00:00Z', createdAt: '2023-01-20T00:00:00Z',
    department: 'Content',
    permissions: [
      { resource: 'games', actions: ['read', 'write'] },
      { resource: 'resources', actions: ['read', 'write', 'delete'] },
    ],
  },
  {
    id: 'usr-005', email: 'viewer@spinpalace.eu', fullName: 'Marco Rossi',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marco',
    role: 'viewer', status: 'active', mfaEnabled: false,
    lastLoginAt: '2025-01-18T09:00:00Z', createdAt: '2023-08-05T00:00:00Z',
    department: 'Spin Palace EU',
    permissions: [
      { resource: 'games', actions: ['read'] },
      { resource: 'websites', actions: ['read'] },
    ],
  },
  {
    id: 'usr-006', email: 'dev@rgp.io', fullName: 'Kevin Park',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kevin',
    role: 'admin', status: 'active', mfaEnabled: true,
    lastLoginAt: '2025-01-20T07:45:00Z', createdAt: '2022-09-01T00:00:00Z',
    department: 'Engineering',
    permissions: [
      { resource: 'games', actions: ['read', 'write', 'publish'] },
      { resource: 'configurations', actions: ['read', 'write'] },
      { resource: 'providers', actions: ['read', 'write'] },
      { resource: 'resources', actions: ['read', 'write'] },
    ],
  },
  {
    id: 'usr-007', email: 'pending@casino.new', fullName: 'Linda Zhao',
    role: 'operator', status: 'pending', mfaEnabled: false,
    createdAt: '2025-01-19T00:00:00Z',
    department: 'Bonus King',
    permissions: [],
  },
  {
    id: 'usr-008', email: 'olduser@legacy.com', fullName: 'Robert Brown',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=robert',
    role: 'viewer', status: 'inactive', mfaEnabled: false,
    lastLoginAt: '2024-06-01T00:00:00Z', createdAt: '2021-03-01T00:00:00Z',
    department: 'Legacy',
    permissions: [{ resource: 'games', actions: ['read'] }],
  },
];

export function getUserById(id: string): User | undefined {
  return MOCK_USERS.find((u) => u.id === id);
}
