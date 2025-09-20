import { SocialFeedProps } from '../lib/types';
import { mockUsers } from '../lib/mock-data';
import { formatDate } from '../lib/utils';
import { Heart, Share2, MessageCircle } from 'lucide-react';

export function SocialFeed({ posts, onLike, onShare }: SocialFeedProps) {
  const getUserById = (userId: string) => {
    return mockUsers.find(user => user.userId === userId);
  };

  return (
    <div className="space-y-4">
      {posts.map((post) => {
        const user = getUserById(post.userId);
        if (!user) return null;

        return (
          <div key={post.postId} className="card hover:shadow-lg transition-shadow duration-200">
            <div className="flex space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-primary flex items-center justify-center">
                {user.profilePicUrl ? (
                  <img 
                    src={user.profilePicUrl} 
                    alt={user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-white font-semibold text-sm">
                    {user.username.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-text-primary">{user.username}</h4>
                  <span className="text-text-secondary text-sm">{user.handle}</span>
                  <span className="text-text-secondary text-sm">·</span>
                  <span className="text-text-secondary text-sm">{formatDate(post.timestamp)}</span>
                </div>
                <p className="body text-text-primary mb-3">{post.content}</p>
                
                {post.imageUrl && (
                  <div className="mb-3 rounded-lg overflow-hidden">
                    <img 
                      src={post.imageUrl} 
                      alt="Post content"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center space-x-6 text-text-secondary">
                  <button
                    onClick={() => onLike?.(post.postId)}
                    className="flex items-center space-x-1 hover:text-red-500 transition-colors duration-200"
                  >
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{post.likesCount}</span>
                  </button>
                  <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors duration-200">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">Reply</span>
                  </button>
                  <button
                    onClick={() => onShare?.(post.postId)}
                    className="flex items-center space-x-1 hover:text-green-500 transition-colors duration-200"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
