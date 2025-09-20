'use client'

import { Event, CardProps } from '@/lib/types'
import { getClubById } from '@/lib/models'
import { Calendar, MapPin, Users, Trophy, DollarSign } from 'lucide-react'
import { cn } from '@/lib/design-system'
import { format } from 'date-fns'

interface EventCardProps extends CardProps {
  event: Event
  variant?: 'compact' | 'detailed'
  showJoinButton?: boolean
}

export function EventCard({
  event,
  variant = 'detailed',
  showJoinButton = true,
  className,
  onClick,
  ...props
}: EventCardProps) {
  const club = getClubById(event.clubId)
  const isCompact = variant === 'compact'

  const formatDateTime = (date: Date) => {
    return format(date, 'MMM dd, HH:mm')
  }

  const getSkillLevelColor = (level: Event['skillLevel']) => {
    switch (level) {
      case 'beginner':
        return 'text-green-400'
      case 'intermediate':
        return 'text-yellow-400'
      case 'advanced':
        return 'text-orange-400'
      case 'expert':
        return 'text-red-400'
      default:
        return 'text-text-secondary'
    }
  }

  return (
    <div
      className={cn(
        "card cursor-pointer hover:bg-surface/80 transition-colors",
        isCompact ? "card-compact" : "card-detailed",
        className
      )}
      onClick={onClick}
      {...props}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className={cn(
            "font-semibold text-text-primary",
            isCompact ? "text-sm" : "text-base"
          )}>
            {event.name}
          </h3>
          {club && (
            <p className="text-xs text-text-secondary mt-1">{club.name}</p>
          )}
        </div>
        <div className={cn(
          "px-2 py-1 rounded-full text-xs font-medium capitalize",
          getSkillLevelColor(event.skillLevel),
          "bg-surface/50"
        )}>
          {event.skillLevel}
        </div>
      </div>

      {!isCompact && event.description && (
        <p className="text-sm text-text-secondary mb-3 line-clamp-2">
          {event.description}
        </p>
      )}

      <div className="space-y-2">
        <div className="flex items-center text-xs text-text-secondary">
          <Calendar className="w-3 h-3 mr-2" />
          <span>{formatDateTime(event.startTime)} - {formatDateTime(event.endTime)}</span>
        </div>

        <div className="flex items-center text-xs text-text-secondary">
          <MapPin className="w-3 h-3 mr-2" />
          <span>{event.location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-text-secondary">
            <Users className="w-3 h-3 mr-2" />
            <span>{event.currentPlayers}/{event.maxPlayers} players</span>
          </div>

          {event.registrationFee && (
            <div className="flex items-center text-xs text-accent">
              <DollarSign className="w-3 h-3 mr-1" />
              <span>{event.registrationFee}</span>
            </div>
          )}
        </div>
      </div>

      {showJoinButton && (
        <div className="mt-4 pt-3 border-t border-surface/50">
          <button
            className={cn(
              "w-full py-2 px-4 rounded-md font-medium transition-colors",
              event.currentPlayers >= event.maxPlayers
                ? "bg-surface text-text-secondary cursor-not-allowed"
                : "bg-primary text-text-primary hover:bg-primary/90"
            )}
            disabled={event.currentPlayers >= event.maxPlayers}
            onClick={(e) => {
              e.stopPropagation()
              // Handle join game logic
              console.log('Joining game:', event.eventId)
            }}
          >
            {event.currentPlayers >= event.maxPlayers ? 'Full' : 'Join Game'}
          </button>
        </div>
      )}
    </div>
  )
}

