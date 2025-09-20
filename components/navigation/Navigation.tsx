'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  Search,
  Users,
  Calendar,
  User,
  Trophy
} from 'lucide-react'
import { NavigationTab } from '@/lib/types'
import { cn } from '@/lib/design-system'

const navigationItems = [
  { id: 'home' as NavigationTab, label: 'Home', icon: Home, href: '/' },
  { id: 'find-games' as NavigationTab, label: 'Find Games', icon: Search, href: '/find-games' },
  { id: 'community' as NavigationTab, label: 'Community', icon: Users, href: '/community' },
  { id: 'schedule' as NavigationTab, label: 'Schedule', icon: Calendar, href: '/schedule' },
  { id: 'sponsorship' as NavigationTab, label: 'Sponsors', icon: Trophy, href: '/sponsorship' },
  { id: 'profile' as NavigationTab, label: 'Profile', icon: User, href: '/profile' },
]

export function Navigation() {
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState<NavigationTab>(() => {
    const currentPath = pathname?.split('/')[1] || 'home'
    return (currentPath as NavigationTab) || 'home'
  })

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-surface px-2 py-2">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-colors min-w-0 flex-1",
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface/80"
              )}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium truncate">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

