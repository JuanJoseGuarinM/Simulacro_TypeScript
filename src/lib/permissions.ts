import type { Role } from '@/types/auth';

export const roles: Role[] = ['ADMIN', 'MANAGER', 'EMPLOYEE'];
export const userStates = ['ACTIVE', 'INACTIVE', 'SUSPENDED'] as const;

export function isRole(value: string): value is Role {
  return roles.includes(value as Role);
}

export function isUserState(value: string): value is (typeof userStates)[number] {
  return userStates.includes(value as (typeof userStates)[number]);
}

export function canManageUsers(role: Role) {
  return role === 'ADMIN';
}

export function canViewUsers(role: Role) {
  return role === 'ADMIN' || role === 'MANAGER';
}

export function canManageSchedules(role: Role) {
  return role === 'ADMIN' || role === 'MANAGER';
}

export function canViewAudit(role: Role) {
  return role === 'ADMIN' || role === 'MANAGER';
}
