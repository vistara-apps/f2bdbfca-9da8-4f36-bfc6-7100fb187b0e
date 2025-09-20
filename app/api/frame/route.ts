import { NextRequest, NextResponse } from 'next/server'
import { validateFrameSignature, createUserFromFrame } from '@/lib/farcaster/frame'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { signature, message, fid, username, displayName, pfpUrl } = body

    // Validate the frame signature
    const isValid = await validateFrameSignature(signature, message)

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid frame signature' },
        { status: 401 }
      )
    }

    // Create or update user
    const frameData = {
      fid,
      username,
      displayName,
      pfpUrl,
      signature,
      message,
    }

    const user = await createUserFromFrame(frameData)

    return NextResponse.json({
      success: true,
      user,
      message: 'User authenticated successfully'
    })

  } catch (error) {
    console.error('Frame authentication error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Handle frame metadata requests
  return NextResponse.json({
    title: 'RallyUp Nohejbal',
    description: 'Connect, Play, Thrive: Your All-in-One Nohejbal Hub',
    image: 'https://i.imgur.com/frame-image.jpg',
    buttons: [
      { label: 'Find Games', action: 'post', target: '/find-games' },
      { label: 'Community', action: 'post', target: '/community' },
      { label: 'Schedule', action: 'post', target: '/schedule' },
    ],
  })
}

