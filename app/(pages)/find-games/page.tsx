'use client'

import { EventCard } from '@/components/ui/EventCard'
import { Button } from '@/components/ui/Button'
import { mockEvents } from '@/lib/models'
import { Filter, MapPin, Calendar, Users } from 'lucide-react'

export default function FindGamesPage() {
  const events = mockEvents

  return (
    <div className="container-frameless space-y-6 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Find Games</h1>
        <Button variant="secondary" size="sm">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Quick Filters */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        <Button variant="secondary" size="sm" className="whitespace-nowrap">
          <MapPin className="w-3 h-3 mr-1" />
          Near Me
        </Button>
        <Button variant="secondary" size="sm" className="whitespace-nowrap">
          <Calendar className="w-3 h-3 mr-1" />
          Today
        </Button>
        <Button variant="secondary" size="sm" className="whitespace-nowrap">
          <Users className="w-3 h-3 mr-1" />
          Beginner
        </Button>
        <Button variant="secondary" size="sm" className="whitespace-nowrap">
          Free
        </Button>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {events.map((event) => (
          <EventCard
            key={event.eventId}
            event={event}
            variant="detailed"
            showJoinButton={true}
          />
        ))}
      </div>

      {events.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            No games found
          </h3>
          <p className="text-text-secondary text-sm mb-4">
            Try adjusting your filters or check back later for new games.
          </p>
          <Button variant="primary">
            Create a Game
          </Button>
        </div>
      )}

      {/* Create Game CTA */}
      <div className="card text-center">
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          Can't find what you're looking for?
        </h3>
        <p className="text-text-secondary text-sm mb-4">
          Create your own game and invite fellow players!
        </p>
        <Button variant="accent" className="w-full">
          Create New Game
        </Button>
      </div>
    </div>
  )
}

