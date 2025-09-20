import { User, Club, Event, Post, Court, Booking } from './types';

// Mock Users
export const mockUsers: User[] = [
  {
    userId: '1',
    username: 'JanNovak',
    handle: '@jannovak',
    profilePicUrl: 'https://via.placeholder.com/100x100/4F46E5/FFFFFF?text=JN',
    bio: 'Nohejbal enthusiast from Prague. Playing for 5 years!',
    expertiseLevel: 'intermediate',
    preferredLocation: 'Prague',
    joinedAt: new Date('2023-01-15'),
  },
  {
    userId: '2',
    username: 'MarieKova',
    handle: '@mariekova',
    profilePicUrl: 'https://via.placeholder.com/100x100/EC4899/FFFFFF?text=MK',
    bio: 'Professional nohejbal player and coach',
    expertiseLevel: 'professional',
    preferredLocation: 'Brno',
    joinedAt: new Date('2022-08-20'),
  },
  {
    userId: '3',
    username: 'PetrSvoboda',
    handle: '@petrsvoboda',
    profilePicUrl: 'https://via.placeholder.com/100x100/10B981/FFFFFF?text=PS',
    bio: 'Weekend warrior, love playing with friends',
    expertiseLevel: 'beginner',
    preferredLocation: 'Ostrava',
    joinedAt: new Date('2023-06-10'),
  },
];

// Mock Clubs
export const mockClubs: Club[] = [
  {
    clubId: '1',
    name: 'Prague Nohejbal Club',
    description: 'The premier nohejbal club in Prague with modern facilities',
    logoUrl: 'https://via.placeholder.com/80x80/4F46E5/FFFFFF?text=PNC',
    location: 'Prague, Czech Republic',
    adminUserId: '1',
    memberCount: 45,
    createdAt: new Date('2020-03-15'),
  },
  {
    clubId: '2',
    name: 'Brno Sports Center',
    description: 'Multi-sport facility with dedicated nohejbal courts',
    logoUrl: 'https://via.placeholder.com/80x80/EC4899/FFFFFF?text=BSC',
    location: 'Brno, Czech Republic',
    adminUserId: '2',
    memberCount: 32,
    createdAt: new Date('2019-11-08'),
  },
];

// Mock Events
export const mockEvents: Event[] = [
  {
    eventId: '1',
    name: 'Weekend Tournament',
    description: 'Friendly tournament for all skill levels. Prizes for winners!',
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // 4 hours later
    location: 'Prague Nohejbal Club',
    clubId: '1',
    maxPlayers: 16,
    currentPlayers: 8,
    registrationFee: 200,
    skillLevel: 'mixed',
    status: 'upcoming',
  },
  {
    eventId: '2',
    name: 'Beginner Training Session',
    description: 'Learn the basics of nohejbal with our professional coaches',
    startTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 2 hours later
    location: 'Brno Sports Center',
    clubId: '2',
    maxPlayers: 12,
    currentPlayers: 5,
    skillLevel: 'beginner',
    status: 'upcoming',
  },
  {
    eventId: '3',
    name: 'Championship Finals',
    description: 'The ultimate showdown between the best players',
    startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    endTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000), // 3 hours later
    location: 'Prague Nohejbal Club',
    clubId: '1',
    maxPlayers: 8,
    currentPlayers: 8,
    registrationFee: 500,
    skillLevel: 'professional',
    status: 'completed',
  },
];

// Mock Posts
export const mockPosts: Post[] = [
  {
    postId: '1',
    userId: '1',
    content: 'Just had an amazing training session! Ready for the weekend tournament 🏐',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    likesCount: 12,
    type: 'text',
  },
  {
    postId: '2',
    userId: '2',
    content: 'New training techniques video is up! Check out how to improve your serve.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    likesCount: 28,
    imageUrl: 'https://via.placeholder.com/400x200/4F46E5/FFFFFF?text=Training+Video',
    type: 'image',
  },
  {
    postId: '3',
    userId: '3',
    content: 'Looking for practice partners in Ostrava area. Anyone interested?',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    likesCount: 7,
    type: 'text',
  },
];

// Mock Courts
export const mockCourts: Court[] = [
  {
    courtId: '1',
    clubId: '1',
    name: 'Court A',
    availabilityStatus: 'available',
    hourlyRate: 300,
  },
  {
    courtId: '2',
    clubId: '1',
    name: 'Court B',
    availabilityStatus: 'occupied',
    hourlyRate: 300,
  },
  {
    courtId: '3',
    clubId: '2',
    name: 'Main Court',
    availabilityStatus: 'available',
    hourlyRate: 250,
  },
];

// Mock Bookings
export const mockBookings: Booking[] = [
  {
    bookingId: '1',
    userId: '1',
    courtId: '1',
    startTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
    endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 2 hours later
    status: 'confirmed',
    totalCost: 600,
  },
];

// Mock Sponsors
export interface Sponsor {
  sponsorId: string;
  name: string;
  logoUrl?: string;
  description: string;
  sponsorshipTypes: string[];
  contactInfo: string;
  website?: string;
}

export const mockSponsors: Sponsor[] = [
  {
    sponsorId: '1',
    name: 'Prague Sports Equipment',
    logoUrl: 'https://via.placeholder.com/80x80/4F46E5/FFFFFF?text=PSE',
    description: 'Leading provider of professional nohejbal equipment and gear in the Czech Republic.',
    sponsorshipTypes: ['Equipment', 'Event Sponsorship', 'Club Support'],
    contactInfo: 'info@praguesports.cz',
    website: 'https://praguesports.cz',
  },
  {
    sponsorId: '2',
    name: 'Czech Nohejbal Federation',
    logoUrl: 'https://via.placeholder.com/80x80/EC4899/FFFFFF?text=CNF',
    description: 'Official governing body for nohejbal in the Czech Republic, promoting the sport nationwide.',
    sponsorshipTypes: ['Tournament Sponsorship', 'Club Development', 'Youth Programs'],
    contactInfo: 'sponsorship@nohejbal.cz',
    website: 'https://nohejbal.cz',
  },
  {
    sponsorId: '3',
    name: 'Active Lifestyle Brands',
    logoUrl: 'https://via.placeholder.com/80x80/10B981/FFFFFF?text=ALB',
    description: 'Premium sportswear and activewear brand supporting local sports communities.',
    sponsorshipTypes: ['Team Kits', 'Event Promotion', 'Community Events'],
    contactInfo: 'partners@activelifestyle.cz',
    website: 'https://activelifestyle.cz',
  },
];
