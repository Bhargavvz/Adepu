// API Base URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// Roles
export const ROLES = {
  ADMIN: 'admin',
  MEMBER: 'member',
  GUEST: 'guest',
} as const;

// Routes
export const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/gallery',
  '/blog',
  '/recipes',
  '/hall-of-fame',
  '/contact',
  '/guestbook',
  '/login',
  '/register',
  '/forgot-password',
];

export const AUTH_ROUTES = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
];

export const MEMBER_ROUTES = [
  '/dashboard',
  '/family-tree',
  '/members',
  '/profile',
  '/events',
  '/forum',
  '/documents',
  '/upload',
];

export const ADMIN_ROUTES = [
  '/admin',
  '/admin/users',
  '/admin/moderation',
  '/admin/settings',
];

// Colors
export const COLORS = {
  PRIMARY: 'blue-600',
  SECONDARY: 'amber-500',
  ACCENT: 'rose-500',
  SUCCESS: 'green-600',
  ERROR: 'red-600',
  WARNING: 'yellow-600',
};

// Date formats
export const DATE_FORMATS = {
  SHORT: 'MMM d, yyyy',
  LONG: 'MMMM d, yyyy',
  FULL: 'MMMM d, yyyy h:mm a',
  TIME: 'h:mm a',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  LARGE_PAGE_SIZE: 20,
};

// Media
export const MEDIA = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/webm', 'video/ogg'],
};