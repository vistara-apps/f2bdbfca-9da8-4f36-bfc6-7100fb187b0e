# RallyUp Nohejbal - Base Mini App

A comprehensive digital hub for nohejbal enthusiasts to connect players, fans, and clubs, streamlining social interaction, scheduling, and community building.

## Features

- **Player & Game Discovery**: Find local nohejbal games, tournaments, and players based on skill level and location
- **Fan Community Hub**: Connect with other fans, discuss matches, and follow favorite clubs
- **Simplified Scheduling & Booking**: Manage court availability and book slots
- **Sponsorship Facilitation**: Connect local businesses with clubs and events

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base (OP Stack) integration via OnchainKit
- **Identity**: Farcaster integration via MiniKit
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles and design tokens
├── components/            # Reusable UI components
│   ├── FrameHeader.tsx    # App header with user context
│   ├── UserProfileCard.tsx # User profile display
│   ├── EventCard.tsx      # Event information card
│   ├── SocialFeed.tsx     # Community posts feed
│   └── ...               # Other components
├── lib/                   # Utilities and types
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Utility functions
│   └── mock-data.ts      # Sample data for development
```

## Design System

The app uses a dark theme with the following color palette:
- **Primary**: `hsl(210 70% 53%)` - Blue accent
- **Accent**: `hsl(325 70% 53%)` - Pink accent  
- **Background**: `hsl(210 21% 15%)` - Dark background
- **Surface**: `hsl(210 21% 19%)` - Card backgrounds
- **Text Primary**: `hsl(210 10% 95%)` - Main text
- **Text Secondary**: `hsl(210 10% 75%)` - Secondary text

## Key Components

### FrameHeader
Displays app branding and user context from Farcaster

### UserProfileCard
Shows user information with skill level and location (compact/detailed variants)

### EventCard
Displays event details with join functionality for upcoming events

### SocialFeed
Community posts with like and share functionality

### CourtAvailabilityGrid
Shows court booking availability with time slots

## Data Model

The app includes entities for:
- **Users**: Player profiles with skill levels and preferences
- **Clubs**: Organizations managing courts and events
- **Events**: Tournaments and games with registration
- **Courts**: Bookable facilities with availability
- **Posts**: Community social content
- **Bookings**: Court reservations

## Development

- Uses TypeScript for type safety
- Implements proper error boundaries and loading states
- Mobile-first responsive design
- Follows Next.js 15 best practices
- Integrates with Base blockchain via OnchainKit
- Uses Farcaster identity via MiniKit

## Deployment

The app is designed to run as a Base Mini App within the Base App ecosystem, leveraging Farcaster's social graph and Base's blockchain infrastructure.

## License

MIT License - see LICENSE file for details
