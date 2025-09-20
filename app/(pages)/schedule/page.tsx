'use client'

import { CourtAvailabilityGrid } from '@/components/booking/CourtAvailabilityGrid'
import { Button } from '@/components/ui/Button'
import { mockCourts, mockBookings } from '@/lib/models'
import { Calendar, Clock, MapPin, Plus } from 'lucide-react'

export default function SchedulePage() {
  const courts = mockCourts
  const userBookings = mockBookings

  return (
    <div className="container-frameless space-y-6 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Schedule</h1>
        <Button variant="primary" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Book Court
        </Button>
      </div>

      {/* Today's Schedule */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Today's Schedule</h2>

        {userBookings.length > 0 ? (
          <div className="space-y-3">
            {userBookings.map((booking) => {
              const court = courts.find(c => c.courtId === booking.courtId)
              return (
                <div key={booking.bookingId} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{court?.name || 'Unknown Court'}</p>
                      <div className="flex items-center space-x-2 text-xs text-text-secondary">
                        <Clock className="w-3 h-3" />
                        <span>{booking.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span>-</span>
                        <span>{booking.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'confirmed'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-6">
            <Calendar className="w-12 h-12 text-text-secondary mx-auto mb-3" />
            <p className="text-text-secondary">No bookings today</p>
            <Button variant="secondary" size="sm" className="mt-3">
              Book a Court
            </Button>
          </div>
        )}
      </div>

      {/* Court Availability */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Court Availability</h2>
        <CourtAvailabilityGrid courts={courts} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="secondary" className="flex flex-col items-center p-4 h-auto">
          <Calendar className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">View Calendar</span>
        </Button>

        <Button variant="secondary" className="flex flex-col items-center p-4 h-auto">
          <MapPin className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Find Courts</span>
        </Button>
      </div>

      {/* Upcoming Events */}
      <div className="card">
        <h3 className="text-md font-semibold mb-3">Upcoming Events</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-sm">Weekend Tournament</p>
              <p className="text-xs text-text-secondary">Sat 10:00 AM - Prague</p>
            </div>
            <Button variant="primary" size="sm">
              Join
            </Button>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-sm">Casual Friday Game</p>
              <p className="text-xs text-text-secondary">Fri 6:00 PM - Brno</p>
            </div>
            <Button variant="secondary" size="sm">
              View
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

