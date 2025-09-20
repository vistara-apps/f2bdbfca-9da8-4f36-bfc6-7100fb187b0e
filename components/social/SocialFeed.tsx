'use client'

import { Post, User } from '@/lib/types'
import { getUserById } from '@/lib/models'
import { Heart, MessageCircle, Share, User as UserIcon } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { cn } from '@/lib/design-system'

interface SocialFeedProps {
  posts: Post[]
  showCreatePost?: boolean
  className?: string
}

interface PostCardProps {
  post: Post
  user?: User
}

function PostCard({ post, user }: PostCardProps) {
  const handleLike = () => {
    // Handle like logic
    console.log('Liking post:', post.postId)
  }

  const handleComment = () => {
    // Handle comment logic
    console.log('Commenting on post:', post.postId)
  }

  const handleShare = () => {
    // Handle share logic
    console.log('Sharing post:', post.postId)
  }

  return (
    <div className="card mb-4">
      {/* Post Header */}
      <div className="flex items-center space-x-3 mb-3">
        {user?.profilePicUrl ? (
          <img
            src={user.profilePicUrl}
            alt={user.username}
            className="w-8 h-8 rounded-full object-cover"
          />
        ) : (
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <UserIcon className="w-4 h-4 text-text-primary" />
          </div>
        )}
        <div className="flex-1">
          <p className="font-medium text-sm text-text-primary">
            @{user?.username || 'Unknown User'}
          </p>
          <p className="text-xs text-text-secondary">
            {formatDistanceToNow(post.timestamp, { addSuffix: true })}
          </p>
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-3">
        <p className="text-sm text-text-primary whitespace-pre-wrap">
          {post.content}
        </p>

        {post.imageUrl && (
          <div className="mt-3 rounded-lg overflow-hidden">
            <img
              src={post.imageUrl}
              alt="Post image"
              className="w-full h-48 object-cover"
            />
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-surface/50">
        <button
          onClick={handleLike}
          className={cn(
            "flex items-center space-x-2 px-3 py-2 rounded-md transition-colors",
            "hover:bg-surface/80"
          )}
        >
          <Heart className={cn(
            "w-4 h-4",
            "text-text-secondary hover:text-red-400"
          )} />
          <span className="text-xs text-text-secondary">{post.likesCount}</span>
        </button>

        <button
          onClick={handleComment}
          className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-surface/80 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-text-secondary" />
          <span className="text-xs text-text-secondary">0</span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-surface/80 transition-colors"
        >
          <Share className="w-4 h-4 text-text-secondary" />
        </button>
      </div>
    </div>
  )
}

export function SocialFeed({ posts, showCreatePost = true, className }: SocialFeedProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {showCreatePost && (
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-text-primary" />
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="Share your nohejbal thoughts..."
                className="w-full bg-transparent text-text-primary placeholder-text-secondary focus:outline-none"
                onClick={() => {
                  // Navigate to create post page
                  console.log('Navigate to create post')
                }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {posts.map((post) => {
          const user = getUserById(post.userId)
          return (
            <PostCard
              key={post.postId}
              post={post}
              user={user}
            />
          )
        })}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-8">
          <p className="text-text-secondary">No posts yet. Be the first to share!</p>
        </div>
      )}
    </div>
  )
}

