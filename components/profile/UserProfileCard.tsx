import { User } from '@/lib/types'
import { Button } from '@/components/ui/Button'
import { User as UserIcon, MapPin, Trophy } from 'lucide-react'

interface UserProfileCardProps {
  user: User
  variant?: 'compact' | 'detailed'
  showEditButton?: boolean
  className?: string
}

export function UserProfileCard({
  user,
  variant = 'detailed',
  showEditButton = false,
  className
}: UserProfileCardProps) {
  const isCompact = variant === 'compact'

  return (
    <div className={`card ${className}`}>
      <div className="flex items-start space-x-4">
        {user.profilePicUrl ? (
          <img
            src={user.profilePicUrl}
            alt={user.username}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <UserIcon className="w-8 h-8 text-text-primary" />
          </div>
        )}

        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-lg font-bold text-text-primary">
                @{user.username}
              </h2>
              <p className="text-sm text-text-secondary">
                {user.handle}
              </p>
            </div>
            {showEditButton && (
              <Button variant="secondary" size="sm">
                Edit Profile
              </Button>
            )}
          </div>

          {!isCompact && (
            <>
              {user.bio && (
                <p className="text-sm text-text-primary mb-3">
                  {user.bio}
                </p>
              )}

              <div className="flex items-center space-x-4 mb-3">
                <div className="flex items-center space-x-1">
                  <Trophy className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium capitalize text-accent">
                    {user.expertiseLevel}
                  </span>
                </div>

                {user.preferredLocation && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4 text-text-secondary" />
                    <span className="text-sm text-text-secondary">
                      {user.preferredLocation}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex space-x-2">
                <Button variant="primary" size="sm">
                  View Stats
                </Button>
                <Button variant="secondary" size="sm">
                  Share Profile
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

