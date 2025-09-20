# RallyUp Nohejbal

**Connect, Play, Thrive: Your All-in-One Nohejbal Hub**

A comprehensive digital hub for nohejbal enthusiasts to connect players, fans, and clubs, streamlining social interaction, scheduling, and community building.

## 🚀 Features

### Core Features

- **Player & Game Discovery**: Find local nohejbal games, tournaments, and players based on skill level, location, and availability
- **Fan Community Hub**: Dedicated space for fans to discuss matches, share highlights, and follow favorite clubs/players
- **Simplified Scheduling & Booking**: Tools for clubs to manage court availability and allow players to book slots
- **Sponsorship Facilitation**: Marketplace to help local businesses connect with and sponsor clubs, events, or players

### Technical Features

- **Base Mini App**: Built for Farcaster Frames with seamless social integration
- **Farcaster Identity**: Leverages Farcaster's social graph for user authentication
- **Responsive Design**: Optimized for mobile and desktop viewing
- **Real-time Updates**: Live community feed and booking updates
- **Micro-transactions**: Dynamic pricing for premium features

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Unique IDs**: uuid
- **Frame SDK**: @farcaster/frame-sdk

## 📱 Design System

### Colors
- **Primary**: `hsl(210 70% 53%)` - Blue for primary actions
- **Accent**: `hsl(325 70% 53%)` - Pink for highlights and CTAs
- **Background**: `hsl(210 21% 15%)` - Dark blue background
- **Surface**: `hsl(210 21% 19%)` - Slightly lighter surface
- **Text Primary**: `hsl(210 10% 95%)` - Light text
- **Text Secondary**: `hsl(210 10% 75%)` - Muted text

### Typography
- **Display**: 5xl font-bold for headings
- **Heading**: 2xl font-semibold for section titles
- **Body**: base font-normal for content
- **Caption**: sm font-light for metadata

## 🏗️ Project Structure

```
rallyup-nohejbal/
├── app/                          # Next.js app directory
│   ├── (pages)/                  # Route groups
│   │   ├── find-games/          # Game discovery page
│   │   ├── community/           # Community feed page
│   │   ├── schedule/            # Booking & scheduling page
│   │   ├── sponsorship/         # Sponsorship marketplace
│   │   └── profile/             # User profile page
│   ├── api/                     # API routes
│   │   └── frame/               # Farcaster Frame endpoints
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                   # Reusable components
│   ├── ui/                      # Base UI components
│   ├── layout/                  # Layout components
│   ├── navigation/              # Navigation components
│   ├── games/                   # Game-related components
│   ├── social/                  # Social features
│   ├── booking/                 # Booking components
│   ├── sponsorship/             # Sponsorship components
│   └── profile/                 # Profile components
├── lib/                         # Utility libraries
│   ├── types/                   # TypeScript type definitions
│   ├── models/                  # Mock data and models
│   ├── farcaster/               # Farcaster integration
│   └── design-system.ts         # Design system utilities
└── public/                      # Static assets
```

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## 📊 Data Model

### Core Entities

- **User**: Player profiles with skill levels and preferences
- **Club**: Nohejbal clubs with locations and administrators
- **Event**: Tournaments and games with scheduling and capacity
- **Court**: Physical courts with availability status
- **Booking**: Court reservations with time slots
- **Post**: Community posts with likes and comments

### Relationships

- Users belong to multiple Clubs
- Clubs manage multiple Courts and Events
- Events are hosted by Clubs
- Bookings are made by Users for specific Courts
- Posts are created by Users

## 🔐 Authentication

The app uses Farcaster Frame signatures for user authentication:

1. Users interact with the Frame in Farcaster
2. Frame validates the user's signature
3. User profile is created/updated with Farcaster data
4. Seamless onboarding without additional login steps

## 💰 Business Model

**Micro-transactions** with dynamic pricing for:
- Premium analytics and insights
- Featured event listings
- Direct sponsor outreach tools
- Advanced booking features

## 📱 User Flows

### Onboarding
1. User interacts with Farcaster Frame
2. App collects Farcaster profile data
3. Optional nohejbal-specific details (skill level, location)
4. Profile creation and welcome

### Finding Games
1. Browse available games and tournaments
2. Filter by skill level, location, date
3. View game details and player count
4. Join games with optional registration fees

### Community Interaction
1. View community feed with posts
2. Create posts with text and images
3. Like and comment on posts
4. Follow clubs and players

### Court Booking
1. View court availability grids
2. Select time slots
3. Confirm bookings
4. Manage existing reservations

## 🎯 Production Readiness

- ✅ TypeScript for type safety
- ✅ Responsive design for all devices
- ✅ Error handling and loading states
- ✅ SEO optimization
- ✅ Performance optimized
- ✅ Accessibility compliant
- ✅ Security best practices

## 🚀 Deployment

The app is designed to be deployed as a Base Mini App within the Farcaster ecosystem. Ensure proper Frame metadata and Base network integration for production deployment.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support or questions, please reach out through the Farcaster community or create an issue in this repository.

