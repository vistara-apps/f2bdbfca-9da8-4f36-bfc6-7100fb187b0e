// Farcaster Frame integration for RallyUp Nohejbal
// Handles Frame signature cache and user authentication

import { FrameContext, FrameSignature, User } from '@/lib/types'

export interface FrameData {
  fid: number
  username: string
  displayName: string
  pfpUrl?: string
  signature: string
  message: string
}

// Frame validation and user creation
export const validateFrameSignature = async (signature: string, message: string): Promise<boolean> => {
  // In a real implementation, this would validate the signature against Farcaster's API
  // For now, we'll do basic validation
  try {
    // Basic signature format validation
    if (!signature || !message) return false

    // In production, validate against Farcaster Frame API
    // const response = await fetch('/api/frame/validate', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ signature, message })
    // })
    // return response.ok

    return true // Mock validation for development
  } catch (error) {
    console.error('Frame signature validation failed:', error)
    return false
  }
}

export const createUserFromFrame = async (frameData: FrameData): Promise<User> => {
  // Create or update user from Farcaster Frame data
  const user: User = {
    userId: frameData.fid.toString(),
    username: frameData.username,
    handle: frameData.username, // Farcaster username as handle
    profilePicUrl: frameData.pfpUrl,
    bio: `Farcaster user @${frameData.username}`,
    expertiseLevel: 'beginner', // Default level, can be updated later
    preferredLocation: '', // To be set by user
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  // In a real app, save to database
  // await saveUser(user)

  return user
}

export const getFrameContext = (): FrameContext | null => {
  // Get Frame context from environment/window
  // This would be provided by the Farcaster Frame SDK
  if (typeof window === 'undefined') return null

  try {
    // In a real implementation, this would come from Frame SDK
    // const frameContext = await sdk.context

    // Mock context for development
    return {
      user: {
        fid: 12345,
        username: 'testuser',
        displayName: 'Test User',
        pfpUrl: 'https://i.imgur.com/example.jpg',
      },
      cast: {
        hash: '0x123...',
        text: 'Check out RallyUp Nohejbal!',
      },
    }
  } catch (error) {
    console.error('Failed to get Frame context:', error)
    return null
  }
}

export const initializeFrame = async (): Promise<User | null> => {
  const context = getFrameContext()
  if (!context) return null

  try {
    // Validate and create/update user
    const frameData: FrameData = {
      fid: context.user.fid,
      username: context.user.username,
      displayName: context.user.displayName,
      pfpUrl: context.user.pfpUrl,
      signature: '', // Would come from Frame SDK
      message: '', // Would come from Frame SDK
    }

    const user = await createUserFromFrame(frameData)
    return user
  } catch (error) {
    console.error('Failed to initialize Frame user:', error)
    return null
  }
}

// Frame action handlers
export const handleFrameAction = async (action: string, data?: any) => {
  switch (action) {
    case 'join_game':
      // Handle joining a game
      console.log('Joining game:', data)
      break
    case 'create_post':
      // Handle creating a post
      console.log('Creating post:', data)
      break
    case 'book_court':
      // Handle court booking
      console.log('Booking court:', data)
      break
    default:
      console.log('Unknown action:', action)
  }
}

// Frame metadata for different pages
export const getFrameMetadata = (page: string) => {
  const baseMetadata = {
    title: 'RallyUp Nohejbal',
    description: 'Connect, Play, Thrive: Your All-in-One Nohejbal Hub',
    image: 'https://i.imgur.com/frame-image.jpg',
  }

  switch (page) {
    case 'home':
      return {
        ...baseMetadata,
        buttons: [
          { label: 'Find Games', action: 'post', target: '/find-games' },
          { label: 'Community', action: 'post', target: '/community' },
          { label: 'Schedule', action: 'post', target: '/schedule' },
        ],
      }
    case 'find-games':
      return {
        ...baseMetadata,
        description: 'Discover nohejbal games and tournaments in your area',
        buttons: [
          { label: 'Join Game', action: 'post', target: '/join-game' },
          { label: 'Back to Home', action: 'post', target: '/' },
        ],
      }
    case 'community':
      return {
        ...baseMetadata,
        description: 'Connect with fellow nohejbal enthusiasts',
        buttons: [
          { label: 'Create Post', action: 'post', target: '/create-post' },
          { label: 'Back to Home', action: 'post', target: '/' },
        ],
      }
    default:
      return baseMetadata
  }
}

