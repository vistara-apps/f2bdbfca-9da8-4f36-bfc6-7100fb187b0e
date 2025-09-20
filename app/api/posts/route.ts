import { NextRequest, NextResponse } from 'next/server';
import { mockPosts } from '../../../lib/mock-data';
import { Post } from '../../../lib/types';

// GET /api/posts - Get all posts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const limit = parseInt(searchParams.get('limit') || '20');

    let filteredPosts = mockPosts;

    if (userId) {
      filteredPosts = filteredPosts.filter(post => post.userId === userId);
    }

    // Sort by timestamp (newest first)
    filteredPosts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    // Apply limit
    const limitedPosts = filteredPosts.slice(0, limit);

    return NextResponse.json({
      data: limitedPosts,
      success: true,
      total: filteredPosts.length
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch posts', success: false },
      { status: 500 }
    );
  }
}

// POST /api/posts - Create new post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, content, imageUrl, type } = body;

    if (!userId || !content) {
      return NextResponse.json(
        { error: 'User ID and content are required', success: false },
        { status: 400 }
      );
    }

    const newPost: Post = {
      postId: `post_${Date.now()}`,
      userId,
      content,
      timestamp: new Date(),
      likesCount: 0,
      imageUrl,
      type: type || (imageUrl ? 'image' : 'text'),
    };

    // In a real app, this would save to database
    mockPosts.push(newPost);

    return NextResponse.json({
      data: newPost,
      success: true,
      message: 'Post created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create post', success: false },
      { status: 500 }
    );
  }
}

