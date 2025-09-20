// Data models and mock data for RallyUp Nohejbal

import { User, Club, Event, Court, Booking, Post, UserWithClubs, ClubWithDetails, EventWithDetails } from '@/lib/types'

// Mock Users
export const mockUsers: User[] = [
  {
    userId: '1',
    username: 'jan_novak',
    handle: 'jan.novak',
    profilePicUrl: 'https://i.imgur.com/example1.jpg',
    bio: 'Passionate nohejbal player from Prague. Love competitive games!',
    expertiseLevel: 'advanced',
    preferredLocation: 'Prague',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-09-15'),
  },
  {
    userId: '2',
    username: 'maria_svobodova',
    handle: 'maria.s',
    profilePicUrl: 'https://i.imgur.com/example2.jpg',
    bio: 'Nohejbal enthusiast and club organizer. Always up for a good game!',
    expertiseLevel: 'expert',
    preferredLocation: 'Brno',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-09-10'),
  },
  {
    userId: '3',
    username: 'tomas_dvorak',
    handle: 'tomas.d',
    bio: 'Beginner player looking to improve my skills. Friendly and enthusiastic!',
    expertiseLevel: 'beginner',
    preferredLocation: 'Ostrava',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-09-05'),
  },
]

// Mock Clubs
export const mockClubs: Club[] = [
  {
    clubId: '1',
    name: 'Prague Nohejbal Club',
    description: 'Premier nohejbal club in Prague with top facilities and competitive teams.',
    logoUrl: 'https://i.imgur.com/club1.jpg',
    location: 'Prague',
    adminUserId: '2',
    createdAt: new Date('2023-06-01'),
    updatedAt: new Date('2024-09-01'),
  },
  {
    clubId: '2',
    name: 'Brno Sports Center',
    description: 'Community-focused nohejbal club with courts for all skill levels.',
    logoUrl: 'https://i.imgur.com/club2.jpg',
    location: 'Brno',
    adminUserId: '1',
    createdAt: new Date('2023-08-15'),
    updatedAt: new Date('2024-08-20'),
  },
]

// Mock Courts
export const mockCourts: Court[] = [
  {
    courtId: '1',
    clubId: '1',
    name: 'Court A',
    availabilityStatus: 'available',
    createdAt: new Date('2023-06-01'),
    updatedAt: new Date('2024-09-15'),
  },
  {
    courtId: '2',
    clubId: '1',
    name: 'Court B',
    availabilityStatus: 'available',
    createdAt: new Date('2023-06-01'),
    updatedAt: new Date('2024-09-15'),
  },
  {
    courtId: '3',
    clubId: '2',
    name: 'Main Court',
    availabilityStatus: 'booked',
    createdAt: new Date('2023-08-15'),
    updatedAt: new Date('2024-09-15'),
  },
]

// Mock Events
export const mockEvents: Event[] = [
  {
    eventId: '1',
    name: 'Weekend Tournament',
    description: 'Exciting nohejbal tournament for intermediate and advanced players.',
    startTime: new Date('2024-09-21T10:00:00'),
    endTime: new Date('2024-09-21T16:00:00'),
    location: 'Prague Sports Complex',
    clubId: '1',
    maxPlayers: 16,
    registrationFee: 50,
    currentPlayers: 12,
    skillLevel: 'intermediate',
    createdAt: new Date('2024-09-01'),
    updatedAt: new Date('2024-09-15'),
  },
  {
    eventId: '2',
    name: 'Casual Friday Game',
    description: 'Relaxed nohejbal game for all skill levels. Perfect for beginners!',
    startTime: new Date('2024-09-20T18:00:00'),
    endTime: new Date('2024-09-20T20:00:00'),
    location: 'Brno Community Center',
    clubId: '2',
    maxPlayers: 8,
    currentPlayers: 6,
    skillLevel: 'beginner',
    createdAt: new Date('2024-09-10'),
    updatedAt: new Date('2024-09-15'),
  },
  {
    eventId: '3',
    name: 'Advanced Training Session',
    description: 'Intensive training for experienced players looking to improve their game.',
    startTime: new Date('2024-09-22T14:00:00'),
    endTime: new Date('2024-09-22T17:00:00'),
    location: 'Prague Nohejbal Club',
    clubId: '1',
    maxPlayers: 12,
    registrationFee: 30,
    currentPlayers: 8,
    skillLevel: 'advanced',
    createdAt: new Date('2024-09-05'),
    updatedAt: new Date('2024-09-15'),
  },
]

// Mock Bookings
export const mockBookings: Booking[] = [
  {
    bookingId: '1',
    userId: '1',
    courtId: '3',
    startTime: new Date('2024-09-20T18:00:00'),
    endTime: new Date('2024-09-20T20:00:00'),
    status: 'confirmed',
    createdAt: new Date('2024-09-15T10:00:00'),
    updatedAt: new Date('2024-09-15T10:00:00'),
  },
]

// Mock Posts
export const mockPosts: Post[] = [
  {
    postId: '1',
    userId: '1',
    content: 'Just had an amazing game at Prague Nohejbal Club! The competition was fierce but so much fun. 🏐 #Nohejbal #Prague',
    imageUrl: 'https://i.imgur.com/game1.jpg',
    timestamp: new Date('2024-09-15T20:30:00'),
    likesCount: 12,
    likedBy: ['2', '3'],
    createdAt: new Date('2024-09-15T20:30:00'),
    updatedAt: new Date('2024-09-15T20:30:00'),
  },
  {
    postId: '2',
    userId: '2',
    content: 'Looking for players for our tournament this weekend! All skill levels welcome. DM me if interested. 🎾',
    timestamp: new Date('2024-09-14T15:45:00'),
    likesCount: 8,
    likedBy: ['1'],
    createdAt: new Date('2024-09-14T15:45:00'),
    updatedAt: new Date('2024-09-14T15:45:00'),
  },
  {
    postId: '3',
    userId: '3',
    content: 'New to nohejbal and loving it! Any tips for beginners? Would appreciate some advice from experienced players. 🙏',
    timestamp: new Date('2024-09-13T12:20:00'),
    likesCount: 15,
    likedBy: ['1', '2'],
    createdAt: new Date('2024-09-13T12:20:00'),
    updatedAt: new Date('2024-09-13T12:20:00'),
  },
]

// Helper functions to get related data
export const getUserById = (userId: string): User | undefined => {
  return mockUsers.find(user => user.userId === userId)
}

export const getClubById = (clubId: string): Club | undefined => {
  return mockClubs.find(club => club.clubId === clubId)
}

export const getEventById = (eventId: string): Event | undefined => {
  return mockEvents.find(event => event.eventId === eventId)
}

export const getCourtById = (courtId: string): Court | undefined => {
  return mockCourts.find(court => court.courtId === courtId)
}

export const getPostsByUserId = (userId: string): Post[] => {
  return mockPosts.filter(post => post.userId === userId)
}

export const getEventsByClubId = (clubId: string): Event[] => {
  return mockEvents.filter(event => event.clubId === clubId)
}

export const getCourtsByClubId = (clubId: string): Court[] => {
  return mockCourts.filter(court => court.clubId === clubId)
}

export const getBookingsByCourtId = (courtId: string): Booking[] => {
  return mockBookings.filter(booking => booking.courtId === courtId)
}

export const getBookingsByUserId = (userId: string): Booking[] => {
  return mockBookings.filter(booking => booking.userId === userId)
}

// Enhanced data with relationships
export const getUserWithClubs = (userId: string): UserWithClubs | undefined => {
  const user = getUserById(userId)
  if (!user) return undefined

  // Mock relationship - in real app this would come from a join table
  const userClubs = user.userId === '1' ? [mockClubs[0]] : [mockClubs[1]]
  const gamesPlayed = mockEvents.filter(event =>
    event.currentPlayers > 0 // Simplified - in real app check registrations
  )

  return {
    ...user,
    clubs: userClubs,
    gamesPlayed,
  }
}

export const getClubWithDetails = (clubId: string): ClubWithDetails | undefined => {
  const club = getClubById(clubId)
  if (!club) return undefined

  const admin = getUserById(club.adminUserId)
  if (!admin) return undefined

  return {
    ...club,
    admin,
    events: getEventsByClubId(clubId),
    courts: getCourtsByClubId(clubId),
    members: mockUsers.slice(0, 3), // Mock members
  }
}

export const getEventWithDetails = (eventId: string): EventWithDetails | undefined => {
  const event = getEventById(eventId)
  if (!event) return undefined

  const club = getClubById(event.clubId)
  if (!club) return undefined

  return {
    ...event,
    club,
    registeredPlayers: mockUsers.slice(0, event.currentPlayers),
    bookings: getBookingsByCourtId(event.clubId), // Simplified
  }
}

