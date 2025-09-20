'use client'

import { UserProfileCard } from '@/components/profile/UserProfileCard'
import { Button } from '@/components/ui/Button'
import { mockUsers, mockClubs, mockEvents } from '@/lib/models'
import { Settings, Trophy, Calendar, Users } from 'lucide-react'

export default function ProfilePage() {
  // Mock current user - in real app this would come from authentication
  const currentUser = mockUsers[0]
  const userClubs = mockClubs.slice(0, 2)
  const userEvents = mockEvents.filter(event => event.currentPlayers > 0)

  return (
    <div className="container-frameless space-y-6 pb-6">
      {/* Profile Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Profile</h1>
        <Button variant="secondary" size="sm">
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>

      {/* User Profile Card */}
      <UserProfileCard user={currentUser} showEditButton={true} />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <Trophy className="w-6 h-6 text-accent mx-auto mb-2" />
          <div className="text-lg font-bold text-accent">24</div>
          <div className="text-xs text-text-secondary">Games Won</div>
        </div>
        <div className="card text-center">
          <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
          <div className="text-lg font-bold text-primary">156</div>
          <div className="text-xs text-text-secondary">Total Games</div>
        </div>
        <div className="card text-center">
          <Users className="w-6 h-6 text-primary mx-auto mb-2" />
          <div className="text-lg font-bold text-primary">89%</div>
          <div className="text-xs text-text-secondary">Win Rate</div>
        </div>
      </div>

      {/* My Clubs */}
      <div className="card">
        <h3 className="text-md font-semibold mb-3">My Clubs</h3>
        <div className="space-y-3">
          {userClubs.map((club) => (
            <div key={club.clubId} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
              <div className="flex items-center space-x-3">
                {club.logoUrl ? (
                  <img
                    src={club.logoUrl}
                    alt={club.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-text-primary" />
                  </div>
                )}
                <div>
                  <p className="font-medium text-sm">{club.name}</p>
                  <p className="text-xs text-text-secondary">{club.location}</p>
                </div>
              </div>
              <Button variant="secondary" size="sm">
                View
              </Button>
            </div>
          ))}
        </div>
        <Button variant="primary" className="w-full mt-3">
          Join New Club
        </Button>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-md font-semibold mb-3">Recent Activity</h3>
        <div className="space-y-3">
          {userEvents.slice(0, 3).map((event) => (
            <div key={event.eventId} className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Calendar className="w-4 h-4 text-text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Joined {event.name}</p>
                <p className="text-xs text-text-secondary">
                  {event.startTime.toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="text-md font-semibold mb-3">Achievements</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-surface/50 rounded-lg text-center">
            <Trophy className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="text-xs font-medium">First Win</p>
          </div>
          <div className="p-3 bg-surface/50 rounded-lg text-center">
            <Users className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-xs font-medium">Team Player</p>
          </div>
          <div className="p-3 bg-surface/50 rounded-lg text-center">
            <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-xs font-medium">Regular</p>
          </div>
          <div className="p-3 bg-surface/50 rounded-lg text-center opacity-50">
            <Trophy className="w-6 h-6 text-text-secondary mx-auto mb-2" />
            <p className="text-xs font-medium text-text-secondary">Champion</p>
          </div>
        </div>
      </div>
    </div>
  )
}

