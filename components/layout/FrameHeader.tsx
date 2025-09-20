'use client'

import { useState, useEffect } from 'react'
import { User } from '@/lib/types'
import { initializeFrame } from '@/lib/farcaster/frame'
import { User as UserIcon, Settings } from 'lucide-react'

export function FrameHeader() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initUser = async () => {
      try {
        const frameUser = await initializeFrame()
        setUser(frameUser)
      } catch (error) {
        console.error('Failed to initialize user:', error)
      } finally {
        setLoading(false)
      }
    }

    initUser()
  }, [])

  if (loading) {
    return (
      <header className="bg-surface border-b border-surface p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-surface rounded-full animate-pulse"></div>
            <div className="w-24 h-4 bg-surface rounded animate-pulse"></div>
          </div>
          <div className="w-6 h-6 bg-surface rounded animate-pulse"></div>
        </div>
      </header>
    )
  }

  return (
    <header className="bg-surface border-b border-surface p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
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
          <div>
            <h1 className="text-lg font-bold text-gradient">RallyUp Nohejbal</h1>
            {user && (
              <p className="text-xs text-text-secondary">@{user.username}</p>
            )}
          </div>
        </div>

        <button className="p-2 hover:bg-surface/80 rounded-md transition-colors">
          <Settings className="w-5 h-5 text-text-secondary" />
        </button>
      </div>
    </header>
  )
}

