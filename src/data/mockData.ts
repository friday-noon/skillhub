/**
 * Mock Data
 * Centralized mock data for development and testing
 * @author Ogx
 */

import type { User, SwapRequest, SwapActivity, Report, AdminUser, Testimonial } from '@/types';

/**
 * Mock users for the platform
 */
export const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    location: "San Francisco, CA",
    avatar: "",
    skillsOffered: ["React", "Node.js", "TypeScript"],
    skillsWanted: ["UI/UX Design", "Figma", "Adobe Creative Suite"],
    availability: "weekends",
    rating: 4.9,
    totalSwaps: 23,
  },
  {
    id: "2", 
    name: "Marcus Thompson",
    location: "New York, NY",
    avatar: "",
    skillsOffered: ["Photography", "Photo Editing", "Lightroom"],
    skillsWanted: ["Web Development", "JavaScript"],
    availability: "evenings",
    rating: 4.7,
    totalSwaps: 18,
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    location: "Austin, TX", 
    avatar: "",
    skillsOffered: ["Spanish", "Content Writing", "SEO"],
    skillsWanted: ["Python", "Data Analysis"],
    availability: "weekdays",
    rating: 4.8,
    totalSwaps: 31,
  },
  {
    id: "4",
    name: "David Kim",
    location: "Seattle, WA",
    avatar: "", 
    skillsOffered: ["Guitar", "Music Production", "Logic Pro"],
    skillsWanted: ["Marketing", "Social Media"],
    availability: "weekends",
    rating: 4.6,
    totalSwaps: 12,
  },
  {
    id: "5",
    name: "Jennifer Wu",
    location: "Los Angeles, CA",
    avatar: "",
    skillsOffered: ["Graphic Design", "Branding", "Illustrator"],
    skillsWanted: ["Video Editing", "After Effects"],
    availability: "flexible",
    rating: 4.9,
    totalSwaps: 45,
  },
  {
    id: "6",
    name: "Alex Johnson", 
    location: "Chicago, IL",
    avatar: "",
    skillsOffered: ["Cooking", "Baking", "Recipe Development"],
    skillsWanted: ["Photography", "Food Styling"],
    availability: "weekends",
    rating: 4.5,
    totalSwaps: 8,
  },
  {
    id: "7",
    name: "Priya Desai",
    location: "San Francisco, CA",
    avatar: "",
    skillsOffered: ["UI/UX Design", "Prototyping", "Figma"],
    skillsWanted: ["Frontend Development", "JavaScript"],
    availability: "evenings",
    rating: 4.8,
    totalSwaps: 12,
  },
  {
    id: "8",
    name: "Diego Ramirez",
    location: "Austin, TX",
    avatar: "",
    skillsOffered: ["Guitar", "Songwriting", "Music Theory"],
    skillsWanted: ["Video Editing", "Sound Engineering"],
    availability: "weeknights",
    rating: 4.6,
    totalSwaps: 9,
  },
  {
    id: "9",
    name: "Lina Zhang",
    location: "Seattle, WA",
    avatar: "",
    skillsOffered: ["Mandarin Tutoring", "Calligraphy", "Tea Ceremony"],
    skillsWanted: ["Yoga", "Meditation Techniques"],
    availability: "weekends",
    rating: 4.9,
    totalSwaps: 14,
  },
  {
    id: "10",
    name: "Marcus Green",
    location: "Atlanta, GA",
    avatar: "",
    skillsOffered: ["Carpentry", "Furniture Restoration", "DIY Projects"],
    skillsWanted: ["Graphic Design", "Photography"],
    availability: "mornings",
    rating: 4.3,
    totalSwaps: 7,
  },
  {
    id: "11",
    name: "Fatima Al-Sayed",
    location: "New York, NY",
    avatar: "",
    skillsOffered: ["Arabic Language", "Poetry", "Cultural Exchange"],
    skillsWanted: ["Podcasting", "Voice Training"],
    availability: "flexible",
    rating: 5.0,
    totalSwaps: 20,
  },
  {
    id: "12",
    name: "Jasper Kim",
    location: "Los Angeles, CA",
    avatar: "",
    skillsOffered: ["Digital Marketing", "SEO", "Social Media Strategy"],
    skillsWanted: ["Public Speaking", "Content Writing"],
    availability: "afternoons",
    rating: 4.7,
    totalSwaps: 11,
  }
];

/**
 * Mock testimonials for the homepage
 */
export const mockTestimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    trade: "Graphic Design → Spanish Lessons",
    story: "Thanks to this platform, I traded my design skills for Spanish lessons. Now I'm fluent and working with clients across Latin America!",
    rating: 5
  },
  {
    name: "Michael R.",
    trade: "Web Development → Guitar Lessons",
    story: "I built a website for a musician who taught me guitar. It's amazing how skills can create such meaningful connections.",
    rating: 5
  },
  {
    name: "Elena K.",
    trade: "Photography → Cooking Classes",
    story: "Exchanged my photography services for cooking lessons. Now I'm hosting dinner parties and building my food blog!",
    rating: 5
  }
];

/**
 * Mock swap requests
 */
export const mockSwapRequests: SwapRequest[] = [
  {
    id: "1",
    type: "sent",
    otherUser: {
      name: "Sarah Chen",
      avatar: "",
      rating: 4.9,
    },
    mySkill: "React",
    theirSkill: "UI/UX Design",
    message: "Hi Sarah! I'd love to learn UI/UX design from you. I have 3+ years of React experience and can help you with modern React patterns, hooks, and performance optimization.",
    status: "pending",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    type: "received",
    otherUser: {
      name: "Marcus Thompson",
      avatar: "",
      rating: 4.7,
    },
    mySkill: "Node.js",
    theirSkill: "Photography",
    message: "Hey! I'm a professional photographer and would love to learn backend development. I can teach you portrait photography, lighting, and photo editing.",
    status: "pending",
    createdAt: "2024-01-14T15:45:00Z",
  },
  {
    id: "3",
    type: "sent",
    otherUser: {
      name: "Elena Rodriguez",
      avatar: "",
      rating: 4.8,
    },
    mySkill: "TypeScript",
    theirSkill: "Spanish",
    message: "Hola Elena! I'd love to learn Spanish from a native speaker. I can teach you TypeScript and help with type safety in large applications.",
    status: "accepted",
    createdAt: "2024-01-13T09:15:00Z",
  },
  {
    id: "4",
    type: "received",
    otherUser: {
      name: "David Kim",
      avatar: "",
      rating: 4.6,
    },
    mySkill: "Python",
    theirSkill: "Guitar",
    message: "I'm a music teacher and would love to learn Python for data analysis. I can teach you guitar, music theory, and help you develop your musical skills.",
    status: "rejected",
    createdAt: "2024-01-12T14:20:00Z",
  },
];

/**
 * Mock admin users
 */
export const mockAdminUsers: AdminUser[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@example.com",
    location: "San Francisco, CA",
    avatar: "",
    skillsOffered: ["React", "Node.js", "TypeScript"],
    skillsWanted: ["UI/UX Design", "Figma"],
    availability: "weekends",
    rating: 4.9,
    totalSwaps: 23,
    status: "active",
    joinDate: "2024-01-15",
    reports: 0,
  },
  {
    id: "2",
    name: "Marcus Thompson",
    email: "marcus@example.com",
    location: "New York, NY",
    avatar: "",
    skillsOffered: ["Photography", "Photo Editing"],
    skillsWanted: ["Web Development"],
    availability: "evenings",
    rating: 4.7,
    totalSwaps: 18,
    status: "active",
    joinDate: "2024-01-10",
    reports: 1,
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    email: "elena@example.com",
    location: "Austin, TX",
    avatar: "",
    skillsOffered: ["Spanish", "Content Writing"],
    skillsWanted: ["Python"],
    availability: "weekdays",
    rating: 4.8,
    totalSwaps: 31,
    status: "suspended",
    joinDate: "2024-01-05",
    reports: 3,
  },
];

/**
 * Mock swap activities
 */
export const mockSwapActivities: SwapActivity[] = [
  {
    id: "1",
    userA: "Sarah Chen",
    userB: "John Doe",
    skillA: "React",
    skillB: "UI/UX Design",
    status: "active",
    date: "2024-01-15",
  },
  {
    id: "2",
    userA: "Marcus Thompson",
    userB: "Elena Rodriguez",
    skillA: "Photography",
    skillB: "Spanish",
    status: "completed",
    date: "2024-01-14",
  },
  {
    id: "3",
    userA: "David Kim",
    userB: "Jennifer Wu",
    skillA: "Guitar",
    skillB: "Graphic Design",
    status: "cancelled",
    date: "2024-01-13",
  },
];

/**
 * Mock reports
 */
export const mockReports: Report[] = [
  {
    id: "1",
    reportedUser: "Marcus Thompson",
    reportedBy: "Sarah Chen",
    reason: "Inappropriate content",
    description: "User posted offensive messages during skill exchange session.",
    status: "pending",
    date: "2024-01-16",
  },
  {
    id: "2",
    reportedUser: "Elena Rodriguez",
    reportedBy: "David Kim",
    reason: "No-show",
    description: "User didn't show up for scheduled skill exchange session without notice.",
    status: "resolved",
    date: "2024-01-15",
  },
];
