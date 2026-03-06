export type UserRole = 'super-admin' | 'admin' | 'operator' | 'content-manager' | 'viewer';
export type UserStatus = 'active' | 'inactive' | 'pending';

export interface Permission {
  resource: string;
  actions: ('read' | 'write' | 'delete' | 'publish')[];
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  role: UserRole;
  permissions: Permission[];
  status: UserStatus;
  lastLoginAt?: string;
  createdAt: string;
  mfaEnabled: boolean;
  department?: string;
}
