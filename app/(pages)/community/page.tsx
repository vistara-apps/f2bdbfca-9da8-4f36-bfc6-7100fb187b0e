'use client'

import { SocialFeed } from '@/components/social/SocialFeed'
import { CreatePostInput } from '@/components/social/CreatePostInput'
import { Button } from '@/components/ui/Button'
import { mockPosts } from '@/lib/models'
import { TrendingUp, Users, MessageSquare } from 'lucide-react'

export default function CommunityPage() {
  const posts = mockPosts

  return (
    <div className="container-frameless space-y-6 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Community</h1>
        <Button variant="secondary" size="sm">
          <TrendingUp className="w-4 h-4 mr-2" />
          Trending
        </Button>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <Users className="w-6 h-6 text-primary mx-auto mb-2" />
          <div className="text-lg font-bold text-primary">1,247</div>
          <div className="text-xs text-text-secondary">Members</div>
        </div>
        <div className="card text-center">
          <MessageSquare className="w-6 h-6 text-accent mx-auto mb-2" />
          <div className="text-lg font-bold text-accent">342</div>
          <div className="text-xs text-text-secondary">Posts Today</div>
        </div>
        <div className="card text-center">
          <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
          <div className="text-lg font-bold text-primary">89%</div>
          <div className="text-xs text-text-secondary">Active</div>
        </div>
      </div>

      {/* Create Post */}
      <CreatePostInput />

      {/* Feed */}
      <SocialFeed posts={posts} showCreatePost={false} />

      {/* Community Guidelines */}
      <div className="card">
        <h3 className="text-md font-semibold mb-3">Community Guidelines</h3>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>• Be respectful to all players and clubs</li>
          <li>• Share positive game experiences</li>
          <li>• Help newcomers learn the game</li>
          <li>• Report any inappropriate content</li>
        </ul>
      </div>
    </div>
  )
}

