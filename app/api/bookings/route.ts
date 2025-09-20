import { NextRequest, NextResponse } from 'next/server';
import { mockBookings, mockCourts } from '../../../lib/mock-data';
import { Booking } from '../../../lib/types';

// GET /api/bookings - Get all bookings
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const courtId = searchParams.get('courtId');
    const status = searchParams.get('status');

    let filteredBookings = mockBookings;

    if (userId) {
      filteredBookings = filteredBookings.filter(booking => booking.userId === userId);
    }

    if (courtId) {
      filteredBookings = filteredBookings.filter(booking => booking.courtId === courtId);
    }

    if (status) {
      filteredBookings = filteredBookings.filter(booking => booking.status === status);
    }

    // Sort by start time
    filteredBookings.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());

    return NextResponse.json({
      data: filteredBookings,
      success: true,
      total: filteredBookings.length
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch bookings', success: false },
      { status: 500 }
    );
  }
}

// POST /api/bookings - Create new booking
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, courtId, startTime, endTime } = body;

    if (!userId || !courtId || !startTime || !endTime) {
      return NextResponse.json(
        { error: 'Missing required fields', success: false },
        { status: 400 }
      );
    }

    // Check if court is available (in a real app, this would check the database)
    const court = mockCourts.find(c => c.courtId === courtId);
    if (!court || court.availabilityStatus !== 'available') {
      return NextResponse.json(
        { error: 'Court is not available', success: false },
        { status: 400 }
      );
    }

    // Calculate total cost
    const start = new Date(startTime);
    const end = new Date(endTime);
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    const totalCost = court.hourlyRate ? court.hourlyRate * hours : 0;

    const newBooking: Booking = {
      bookingId: `booking_${Date.now()}`,
      userId,
      courtId,
      startTime: start,
      endTime: end,
      status: 'confirmed',
      totalCost,
    };

    // In a real app, this would save to database
    mockBookings.push(newBooking);

    return NextResponse.json({
      data: newBooking,
      success: true,
      message: 'Booking created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create booking', success: false },
      { status: 500 }
    );
  }
}
