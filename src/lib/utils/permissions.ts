import { User } from '@/types';

export type UserRole = 'admin' | 'member' | 'guest';

export const hasRole = (user: User | null, role: UserRole): boolean => {
  if (!user) return false;
  return user.role === role;
};

export const hasAnyRole = (user: User | null, roles: UserRole[]): boolean => {
  if (!user) return false;
  return roles.includes(user.role as UserRole);
};

export const hasPermission = (user: User | null, permission: string): boolean => {
  if (!user) return false;
  
  // In a real app, you would check against a permissions system
  // For now, we'll use a simple role-based approach
  const permissions: Record<UserRole, string[]> = {
    admin: [
      'read:all',
      'write:all',
      'delete:all',
      'manage:users',
      'manage:content',
      'manage:settings',
    ],
    member: [
      'read:public',
      'read:family',
      'write:own',
      'comment',
    ],
    guest: [
      'read:public',
    ],
  };
  
  return permissions[user.role as UserRole]?.includes(permission) || false;
};

export const isAdmin = (user: User | null): boolean => {
  if (!user) return false;
  return user.role === 'admin';
};

export const isMember = (user: User | null): boolean => {
  if (!user) return false;
  return user.role === 'member' || user.role === 'admin';
};

export const canViewProfile = (currentUser: User | null, targetUser: User): boolean => {
  // Users can always view their own profile
  if (currentUser && currentUser.id === targetUser.id) {
    return true;
  }
  
  // Private profiles can only be viewed by family members
  if (targetUser.isPrivate) {
    return !!currentUser && currentUser.role !== 'guest';
  }
  
  // Public profiles can be viewed by everyone
  return true;
};

export const canEditProfile = (currentUser: User | null, targetUserId: string): boolean => {
  if (!currentUser) return false;
  
  // Users can edit their own profile
  if (currentUser.id === targetUserId) {
    return true;
  }
  
  // Admins can edit any profile
  return currentUser.role === 'admin';
};

export const canUploadMedia = (user: User | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'member';
};

export const canCreateBlogPost = (user: User | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'member';
};

export const canModerateContent = (user: User | null): boolean => {
  if (!user) return false;
  return user.role === 'admin';
};

export const canAccessAdminPanel = (user: User | null): boolean => {
  if (!user) return false;
  return user.role === 'admin';
};

export const canViewFamilyTree = (user: User | null): boolean => {
  if (!user) return false;
  return user.role === 'admin' || user.role === 'member';
};