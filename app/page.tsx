import { Suspense } from 'react'
import { EventCard } from '@/components/ui/EventCard'
import { SocialFeed } from '@/components/social/SocialFeed'
import { Button } from '@/components/ui/Button'
import { mockEvents, mockPosts } from '@/lib/models'
import { Calendar, Users, Trophy, TrendingUp } from 'lucide-react'

export default function HomePage() {
  const upcomingEvents = mockEvents.slice(0, 2)
  const recentPosts = mockPosts.slice(0, 3)

  return (
    <div className="container-frameless space-y-6 pb-6">
      {/* Welcome Section */}
      <section className="text-center py-6">
        <h1 className="text-2xl font-bold text-gradient mb-2">
          Welcome to RallyUp Nohejbal!
        </h1>
        <p className="text-text-secondary text-sm">
          Connect, Play, Thrive: Your All-in-One Nohejbal Hub
        </p>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-3">
        <Button
          variant="primary"
          className="flex flex-col items-center p-4 h-auto"
          href="/find-games"
        >
          <Calendar className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Find Games</span>
        </Button>

        <Button
          variant="secondary"
          className="flex flex-col items-center p-4 h-auto"
          href="/community"
        >
          <Users className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Community</span>
        </Button>

        <Button
          variant="secondary"
          className="flex flex-col items-center p-4 h-auto"
          href="/schedule"
        >
          <TrendingUp className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Schedule</span>
        </Button>

        <Button
          variant="accent"
          className="flex flex-col items-center p-4 h-auto"
          href="/sponsorship"
        >
          <Trophy className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Sponsors</span>
        </Button>
      </section>

      {/* Upcoming Events */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Upcoming Events</h2>
          <Button variant="secondary" size="sm" href="/find-games">
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <EventCard key={event.eventId} event={event} variant="compact" />
          ))}
        </div>
      </section>

      {/* Community Feed */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Community Feed</h2>
          <Button variant="secondary" size="sm" href="/community">
            View All
          </Button>
        </div>

        <Suspense fallback={<div className="text-center py-8">Loading posts...</div>}>
          <SocialFeed posts={recentPosts} showCreatePost={false} />
        </Suspense>
      </section>

      {/* Stats Section */}
      <section className="card">
        <h3 className="text-md font-semibold mb-3">Your Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-primary">12</div>
            <div className="text-xs text-text-secondary">Games Played</div>
          </div>
          <div>
            <div className="text-xl font-bold text-accent">8</div>
            <div className="text-xs text-text-secondary">Tournaments</div>
          </div>
          <div>
            <div className="text-xl font-bold text-primary">156</div>
            <div className="text-xs text-text-secondary">Points</div>
          </div>
        </div>
      </section>
    </div>
  )
}

