// User interface
export interface User {
  id: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'member' | 'guest';
  profilePhotoUrl?: string;
  bio?: string;
  location?: string;
  joinDate: string;
  lastActive: string;
  isPrivate: boolean;
  twoFactorEnabled: boolean;
  generation?: number;
}

// Family Tree Node
export interface FamilyTreeNode {
  id: string;
  userId?: string; // Link to user if exists
  name: string;
  firstName: string;
  lastName: string;
  birthDate?: string;
  deathDate?: string;
  bio?: string;
  photoUrl?: string;
  parentId?: string;
  spouseIds: string[];
  childIds: string[];
  generation: number;
  isPrivate: boolean;
}

// Media (Image/Video)
export interface Media {
  id: string;
  title: string;
  description?: string;
  url: string;
  thumbnailUrl?: string;
  type: 'image' | 'video';
  uploadDate: string;
  uploaderId: string;
  tags: string[];
  albumId?: string;
  peopleIds: string[]; // Tagged people
  isApproved: boolean;
  approvedBy?: string;
  approvedDate?: string;
}

// Album
export interface Album {
  id: string;
  title: string;
  description?: string;
  coverImageId?: string;
  createdDate: string;
  creatorId: string;
  isPrivate: boolean;
}

// Event
export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  hostId: string;
  isPrivate: boolean;
  maxAttendees?: number;
  rsvpDeadline?: string;
  imageUrl?: string;
}

// RSVP
export interface Rsvp {
  id: string;
  eventId: string;
  userId: string;
  status: 'going' | 'maybe' | 'not-going';
  guestCount: number;
  dietaryRestrictions?: string;
  timestamp: string;
}

// Blog Post
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage?: string;
  authorId: string;
  publishDate: string;
  lastUpdated: string;
  tags: string[];
  isPublished: boolean;
  viewCount: number;
}

// Comment
export interface Comment {
  id: string;
  content: string;
  authorId: string;
  parentId?: string; // For nested comments
  createdAt: string;
  updatedAt: string;
  isApproved: boolean;
  resourceId: string; // ID of the resource being commented on (post, media, etc.)
  resourceType: 'blog' | 'media' | 'event' | 'forum';
}

// Recipe
export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  servings: number;
  region: string;
  authorId: string;
  createdDate: string;
  imageUrl?: string;
  tags: string[];
}

// Forum Category
export interface ForumCategory {
  id: string;
  name: string;
  description: string;
  order: number;
  icon?: string;
}

// Forum Thread
export interface ForumThread {
  id: string;
  title: string;
  content: string;
  authorId: string;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
  isPinned: boolean;
  isLocked: boolean;
  viewCount: number;
  replyCount: number;
  lastActivity: string;
}

// Forum Post (reply to thread)
export interface ForumPost {
  id: string;
  content: string;
  authorId: string;
  threadId: string;
  parentId?: string; // For nested replies
  createdAt: string;
  updatedAt: string;
  isApproved: boolean;
}

// Generation
export interface Generation {
  id: number;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
}

// Notification
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: string;
  relatedResourceId?: string;
  relatedResourceType?: string;
}

// Activity Feed Item
export interface ActivityFeedItem {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  action: string;
  targetType: string;
  targetId: string;
  targetTitle: string;
  timestamp: string;
}

// Search Result
export interface SearchResult {
  id: string;
  type: 'user' | 'media' | 'blog' | 'recipe' | 'event' | 'forum';
  title: string;
  description: string;
  imageUrl?: string;
  date: string;
}

// API Response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
  meta?: {
    page?: number;
    limit?: number;
    totalCount?: number;
    totalPages?: number;
  };
}