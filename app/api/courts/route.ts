import { NextRequest, NextResponse } from 'next/server';
import { mockCourts } from '../../../lib/mock-data';

// GET /api/courts - Get all courts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const clubId = searchParams.get('clubId');
    const status = searchParams.get('status');

    let filteredCourts = mockCourts;

    if (clubId) {
      filteredCourts = filteredCourts.filter(court => court.clubId === clubId);
    }

    if (status) {
      filteredCourts = filteredCourts.filter(court => court.availabilityStatus === status);
    }

    return NextResponse.json({
      data: filteredCourts,
      success: true,
      total: filteredCourts.length
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch courts', success: false },
      { status: 500 }
    );
  }
}

