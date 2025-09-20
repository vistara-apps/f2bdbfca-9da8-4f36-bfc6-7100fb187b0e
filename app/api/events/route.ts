import { NextRequest, NextResponse } from 'next/server';
import { mockEvents } from '../../../lib/mock-data';
import { Event } from '../../../lib/types';

// GET /api/events - Get all events
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const skillLevel = searchParams.get('skillLevel');
    const location = searchParams.get('location');

    let filteredEvents = mockEvents;

    if (status) {
      filteredEvents = filteredEvents.filter(event => event.status === status);
    }

    if (skillLevel) {
      filteredEvents = filteredEvents.filter(event => event.skillLevel === skillLevel);
    }

    if (location) {
      filteredEvents = filteredEvents.filter(event =>
        event.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Sort by start time
    filteredEvents.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());

    return NextResponse.json({
      data: filteredEvents,
      success: true,
      total: filteredEvents.length
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch events', success: false },
      { status: 500 }
    );
  }
}

// POST /api/events - Create new event
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      startTime,
      endTime,
      location,
      clubId,
      maxPlayers,
      registrationFee,
      skillLevel
    } = body;

    if (!name || !startTime || !endTime || !location || !clubId) {
      return NextResponse.json(
        { error: 'Missing required fields', success: false },
        { status: 400 }
      );
    }

    const newEvent: Event = {
      eventId: `event_${Date.now()}`,
      name,
      description,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      location,
      clubId,
      maxPlayers: maxPlayers || 16,
      currentPlayers: 0,
      registrationFee,
      skillLevel,
      status: 'upcoming',
    };

    // In a real app, this would save to database
    mockEvents.push(newEvent);

    return NextResponse.json({
      data: newEvent,
      success: true,
      message: 'Event created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create event', success: false },
      { status: 500 }
    );
  }
}

