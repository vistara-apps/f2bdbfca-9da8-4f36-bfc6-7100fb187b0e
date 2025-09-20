// TypeScript types for RallyUp Nohejbal
// Based on the specified data model

export interface User {
  userId: string
  username: string
  handle: string
  profilePicUrl?: string
  bio?: string
  expertiseLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  preferredLocation?: string
  createdAt: Date
  updatedAt: Date
}

export interface Club {
  clubId: string
  name: string
  description?: string
  logoUrl?: string
  location: string
  adminUserId: string
  createdAt: Date
  updatedAt: Date
}

export interface Event {
  eventId: string
  name: string
  description?: string
  startTime: Date
  endTime: Date
  location: string
  clubId: string
  maxPlayers: number
  registrationFee?: number
  currentPlayers: number
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  createdAt: Date
  updatedAt: Date
}

export interface Court {
  courtId: string
  clubId: string
  name: string
  availabilityStatus: 'available' | 'booked' | 'maintenance'
  createdAt: Date
  updatedAt: Date
}

export interface Booking {
  bookingId: string
  userId: string
  courtId: string
  startTime: Date
  endTime: Date
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  createdAt: Date
  updatedAt: Date
}

export interface Post {
  postId: string
  userId: string
  content: string
  imageUrl?: string
  timestamp: Date
  likesCount: number
  likedBy: string[] // Array of user IDs who liked this post
  createdAt: Date
  updatedAt: Date
}

// Relationship types
export interface UserWithClubs extends User {
  clubs: Club[]
  gamesPlayed: Event[]
}

export interface ClubWithDetails extends Club {
  admin: User
  events: Event[]
  courts: Court[]
  members: User[]
}

export interface EventWithDetails extends Event {
  club: Club
  registeredPlayers: User[]
  bookings: Booking[]
}

export interface CourtWithDetails extends Court {
  club: Club
  bookings: Booking[]
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Form types
export interface CreateUserForm {
  username: string
  handle: string
  bio?: string
  expertiseLevel: User['expertiseLevel']
  preferredLocation?: string
}

export interface CreateEventForm {
  name: string
  description?: string
  startTime: Date
  endTime: Date
  location: string
  maxPlayers: number
  registrationFee?: number
  skillLevel: Event['skillLevel']
}

export interface CreatePostForm {
  content: string
  imageUrl?: string
}

export interface CreateBookingForm {
  courtId: string
  startTime: Date
  endTime: Date
}

// Filter and search types
export interface GameFilters {
  skillLevel?: Event['skillLevel']
  location?: string
  dateRange?: {
    start: Date
    end: Date
  }
  maxPlayers?: number
  registrationFee?: {
    min?: number
    max?: number
  }
}

export interface PostFilters {
  userId?: string
  dateRange?: {
    start: Date
    end: Date
  }
  hasImage?: boolean
}

// Farcaster Frame types
export interface FrameContext {
  user: {
    fid: number
    username: string
    displayName: string
    pfpUrl?: string
  }
  cast: {
    hash: string
    text: string
  }
}

export interface FrameSignature {
  signature: string
  message: string
  fid: number
}

// Navigation types
export type NavigationTab = 'home' | 'find-games' | 'community' | 'schedule' | 'profile' | 'sponsorship'

// Component prop types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface CardProps extends BaseComponentProps {
  variant?: 'default' | 'compact' | 'detailed'
  onClick?: () => void
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

