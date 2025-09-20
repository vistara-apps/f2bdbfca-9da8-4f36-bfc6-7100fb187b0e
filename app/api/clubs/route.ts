import { NextRequest, NextResponse } from 'next/server';
import { mockClubs } from '../../../lib/mock-data';

// GET /api/clubs - Get all clubs
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get('location');

    let filteredClubs = mockClubs;

    if (location) {
      filteredClubs = filteredClubs.filter(club =>
        club.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    return NextResponse.json({
      data: filteredClubs,
      success: true,
      total: filteredClubs.length
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch clubs', success: false },
      { status: 500 }
    );
  }
}

