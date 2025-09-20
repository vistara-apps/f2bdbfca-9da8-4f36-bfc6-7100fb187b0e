import { EventCardProps } from '../lib/types';
import { formatDate, getEventStatusColor } from '../lib/utils';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';

export function EventCard({ event, variant = 'upcoming', onJoin }: EventCardProps) {
  const isUpcoming = variant === 'upcoming' && event.status === 'upcoming';
  const canJoin = isUpcoming && event.currentPlayers < event.maxPlayers;

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="heading text-text-primary mb-1">{event.name}</h3>
          <p className="body text-text-secondary mb-3">{event.description}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getEventStatusColor(event.status)}`}>
          {event.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(event.startTime)}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <MapPin className="w-4 h-4" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Users className="w-4 h-4" />
          <span>{event.currentPlayers}/{event.maxPlayers} players</span>
        </div>
        {event.registrationFee && (
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <DollarSign className="w-4 h-4" />
            <span>{event.registrationFee} CZK</span>
          </div>
        )}
        {event.skillLevel && (
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-text-secondary">Skill Level:</span>
            <span className="capitalize text-primary font-medium">{event.skillLevel}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(event.currentPlayers / event.maxPlayers) * 100}%` }}
          ></div>
        </div>
        {canJoin && onJoin && (
          <button
            onClick={() => onJoin(event.eventId)}
            className="btn-primary ml-4 whitespace-nowrap"
          >
            Join Event
          </button>
        )}
      </div>
    </div>
  );
}
