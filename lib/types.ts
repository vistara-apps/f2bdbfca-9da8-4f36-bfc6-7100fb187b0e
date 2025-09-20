// User Types
export interface User {
  userId: string;
  username: string;
  handle: string;
  profilePicUrl?: string;
  bio?: string;
  expertiseLevel: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  preferredLocation?: string;
  joinedAt: Date;
}

// Club Types
export interface Club {
  clubId: string;
  name: string;
  description: string;
  logoUrl?: string;
  location: string;
  adminUserId: string;
  memberCount: number;
  createdAt: Date;
}

// Event Types
export interface Event {
  eventId: string;
  name: string;
  description: string;
  startTime: Date;
  endTime: Date;
  location: string;
  clubId: string;
  maxPlayers: number;
  currentPlayers: number;
  registrationFee?: number;
  skillLevel?: 'beginner' | 'intermediate' | 'advanced' | 'mixed';
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
}

// Court Types
export interface Court {
  courtId: string;
  clubId: string;
  name: string;
  availabilityStatus: 'available' | 'occupied' | 'maintenance';
  hourlyRate?: number;
}

// Booking Types
export interface Booking {
  bookingId: string;
  userId: string;
  courtId: string;
  startTime: Date;
  endTime: Date;
  status: 'confirmed' | 'pending' | 'cancelled';
  totalCost?: number;
}

// Post Types
export interface Post {
  postId: string;
  userId: string;
  content: string;
  timestamp: Date;
  likesCount: number;
  imageUrl?: string;
  type: 'text' | 'image' | 'event_share';
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

// Component Props Types
export interface UserProfileCardProps {
  user: User;
  variant?: 'compact' | 'detailed';
}

export interface EventCardProps {
  event: Event;
  variant?: 'upcoming' | 'past';
  onJoin?: (eventId: string) => void;
}

export interface CourtAvailabilityGridProps {
  courts: Court[];
  variant?: 'daily' | 'weekly';
  selectedDate?: Date;
  onBookCourt?: (court: Court) => void;
}

export interface CreatePostInputProps {
  onPost: (content: string, imageUrl?: string) => void;
  placeholder?: string;
}

export interface SocialFeedProps {
  posts: Post[];
  onLike?: (postId: string) => void;
  onShare?: (postId: string) => void;
}

// Sponsor Types
export interface Sponsor {
  sponsorId: string;
  name: string;
  logoUrl?: string;
  description: string;
  sponsorshipTypes: string[];
  contactInfo: string;
  website?: string;
}

export interface SponsorshipCardProps {
  sponsor: Sponsor;
  onContact: (sponsorId: string) => void;
}
