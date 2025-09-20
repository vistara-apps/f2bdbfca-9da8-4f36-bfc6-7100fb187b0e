import { NextRequest, NextResponse } from 'next/server';
import { mockUsers } from '../../../lib/mock-data';
import { User } from '../../../lib/types';

// GET /api/users - Get all users
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const skillLevel = searchParams.get('skillLevel');
    const location = searchParams.get('location');

    let filteredUsers = mockUsers;

    if (skillLevel) {
      filteredUsers = filteredUsers.filter(user => user.expertiseLevel === skillLevel);
    }

    if (location) {
      filteredUsers = filteredUsers.filter(user =>
        user.preferredLocation?.toLowerCase().includes(location.toLowerCase())
      );
    }

    return NextResponse.json({
      data: filteredUsers,
      success: true,
      total: filteredUsers.length
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users', success: false },
      { status: 500 }
    );
  }
}

// POST /api/users - Create new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, handle, bio, expertiseLevel, preferredLocation } = body;

    if (!username || !handle) {
      return NextResponse.json(
        { error: 'Username and handle are required', success: false },
        { status: 400 }
      );
    }

    const newUser: User = {
      userId: `user_${Date.now()}`,
      username,
      handle,
      bio,
      expertiseLevel: expertiseLevel || 'beginner',
      preferredLocation,
      joinedAt: new Date(),
    };

    // In a real app, this would save to database
    mockUsers.push(newUser);

    return NextResponse.json({
      data: newUser,
      success: true,
      message: 'User created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user', success: false },
      { status: 500 }
    );
  }
}

