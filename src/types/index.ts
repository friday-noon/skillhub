/**
 * Type Definitions
 * Centralized type definitions for the SkillHub application
 * @author Ogx
 */

// User Types
export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  location: string;
  bio?: string;
  avatar: string;
  skillsOffered: string[];
  skillsWanted: string[];
  availability: string;
  timezone?: string;
  rating: number;
  totalSwaps: number;
  joinDate?: string;
  isAvailable?: boolean;
  status?: UserStatus;
  role?: UserRole;
}

export type UserStatus = 'active' | 'suspended' | 'banned' | 'blocked';
export type UserRole = 'user' | 'admin';

// Swap Request Types
export interface SwapRequest {
  id: string;
  type: 'sent' | 'received';
  otherUser: {
    name: string;
    avatar: string;
    rating: number;
  };
  mySkill: string;
  theirSkill: string;
  message: string;
  status: RequestStatus;
  createdAt: string;
}

export type RequestStatus = 'pending' | 'accepted' | 'rejected';

// Swap Activity Types
export interface SwapActivity {
  id: string;
  userA: string;
  userB: string;
  skillA: string;
  skillB: string;
  status: SwapStatus;
  date: string;
}

export type SwapStatus = 'active' | 'completed' | 'cancelled';

// Report Types
export interface Report {
  id: string;
  reportedUser: string;
  reportedBy: string;
  reason: string;
  description: string;
  status: ReportStatus;
  date: string;
}

export type ReportStatus = 'pending' | 'resolved' | 'dismissed';

// Filter Types
export interface FilterOptions {
  search: string;
  skillCategory: string;
  availability: string;
  location: string;
}

// Authentication Types
export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  requireAuth: () => boolean;
}

// Testimonial Types
export interface Testimonial {
  name: string;
  trade: string;
  story: string;
  rating: number;
}

// Component Props Types
export interface UserCardProps {
  user: User;
  onRequestSwap: (userId: string) => void;
}

export interface SkillFilterProps {
  onFiltersChange: (filters: FilterOptions) => void;
}

// Admin Panel Types
export interface AdminUser extends User {
  email: string;
  reports: number;
}

// Utility Types
export type Availability = 
  | 'weekdays' 
  | 'weekends' 
  | 'evenings' 
  | 'mornings' 
  | 'afternoons' 
  | 'weeknights' 
  | 'flexible';

export type Timezone = 'PST' | 'MST' | 'CST' | 'EST';

// Form Types
export interface ProfileFormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  timezone: Timezone;
  availability: Availability;
}

export interface SwapRequestFormData {
  mySkill: string;
  theirSkill: string;
  message: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignUpFormData extends LoginFormData {
  name: string;
  confirmPassword: string;
}
