/**
 * Application Constants
 * Centralized location for all constant values used across the application
 * @author Ogx
 */

// App Metadata
export const APP_NAME = 'SkillHub';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = 'A modern skill exchange platform';
export const APP_AUTHOR = 'Ogx';

// Pagination
export const USERS_PER_PAGE = 3;
export const MAX_PAGE_BUTTONS = 5;

// User Ratings
export const MIN_RATING = 0;
export const MAX_RATING = 5;

// Status Types
export const USER_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  BANNED: 'banned',
  BLOCKED: 'blocked',
} as const;

export const REQUEST_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
} as const;

export const SWAP_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// Availability Options
export const AVAILABILITY_OPTIONS = [
  { value: 'weekdays', label: 'Weekdays' },
  { value: 'weekends', label: 'Weekends' },
  { value: 'evenings', label: 'Evenings' },
  { value: 'mornings', label: 'Mornings' },
  { value: 'afternoons', label: 'Afternoons' },
  { value: 'weeknights', label: 'Weeknights' },
  { value: 'flexible', label: 'Flexible' },
] as const;

// Time Zones
export const TIMEZONE_OPTIONS = [
  { value: 'PST', label: 'Pacific Time (PST)' },
  { value: 'MST', label: 'Mountain Time (MST)' },
  { value: 'CST', label: 'Central Time (CST)' },
  { value: 'EST', label: 'Eastern Time (EST)' },
] as const;

// Animation Delays
export const ANIMATION_DELAY_INCREMENT = 0.1; // in seconds
export const ANIMATION_DELAY_TESTIMONIAL = 0.2; // in seconds

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'skillhub_user_preferences',
  AUTH_TOKEN: 'skillhub_auth_token',
  THEME: 'skillhub_theme',
} as const;

// API Endpoints (for future implementation)
export const API_ENDPOINTS = {
  USERS: '/api/users',
  SWAP_REQUESTS: '/api/swap-requests',
  AUTH: '/api/auth',
  ADMIN: '/api/admin',
} as const;

// Validation Rules
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  MIN_USERNAME_LENGTH: 3,
  MAX_USERNAME_LENGTH: 50,
  MAX_BIO_LENGTH: 500,
  MAX_MESSAGE_LENGTH: 1000,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You must be logged in to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION: 'Please check your input and try again.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully!',
  REQUEST_SENT: 'Swap request sent successfully!',
  REQUEST_ACCEPTED: 'Request accepted!',
  REQUEST_REJECTED: 'Request rejected.',
} as const;
