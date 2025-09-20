import { User } from '../lib/types';
import { UserProfileCardProps } from '../lib/types';
import { getSkillLevelColor, formatDateShort } from '../lib/utils';
import { MapPin, Calendar } from 'lucide-react';

export function UserProfileCard({ user, variant = 'compact' }: UserProfileCardProps) {
  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg border border-gray-700">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-primary flex items-center justify-center">
          {user.profilePicUrl ? (
            <img 
              src={user.profilePicUrl} 
              alt={user.username}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-white font-semibold">
              {user.username.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary truncate">{user.username}</h3>
          <p className="text-sm text-text-secondary truncate">{user.handle}</p>
          <div className="flex items-center space-x-2 mt-1">
            <span className={`inline-block w-2 h-2 rounded-full ${getSkillLevelColor(user.expertiseLevel)}`}></span>
            <span className="text-xs text-text-secondary capitalize">{user.expertiseLevel}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-primary flex items-center justify-center">
          {user.profilePicUrl ? (
            <img 
              src={user.profilePicUrl} 
              alt={user.username}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-white font-bold text-lg">
              {user.username.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex-1">
          <h2 className="heading text-text-primary">{user.username}</h2>
          <p className="text-text-secondary mb-2">{user.handle}</p>
          {user.bio && (
            <p className="body text-text-secondary mb-3">{user.bio}</p>
          )}
          <div className="flex flex-wrap gap-3 text-sm">
            <div className="flex items-center space-x-1">
              <span className={`w-3 h-3 rounded-full ${getSkillLevelColor(user.expertiseLevel)}`}></span>
              <span className="text-text-secondary capitalize">{user.expertiseLevel}</span>
            </div>
            {user.preferredLocation && (
              <div className="flex items-center space-x-1 text-text-secondary">
                <MapPin className="w-3 h-3" />
                <span>{user.preferredLocation}</span>
              </div>
            )}
            <div className="flex items-center space-x-1 text-text-secondary">
              <Calendar className="w-3 h-3" />
              <span>Joined {formatDateShort(user.joinedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
