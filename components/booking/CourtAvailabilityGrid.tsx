import { Court } from '@/lib/types'
import { getClubById } from '@/lib/models'
import { Clock, MapPin } from 'lucide-react'
import { format } from 'date-fns'

interface CourtAvailabilityGridProps {
  courts: Court[]
  selectedDate?: Date
}

export function CourtAvailabilityGrid({
  courts,
  selectedDate = new Date()
}: CourtAvailabilityGridProps) {
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ]

  const handleTimeSlotClick = (courtId: string, timeSlot: string) => {
    console.log('Booking court:', courtId, 'at time:', timeSlot)
    // Handle booking logic
  }

  return (
    <div className="space-y-4">
      {courts.map((court) => {
        const club = getClubById(court.clubId)

        return (
          <div key={court.courtId} className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-text-primary">{court.name}</h3>
                {club && (
                  <p className="text-sm text-text-secondary">{club.name}</p>
                )}
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                court.availabilityStatus === 'available'
                  ? 'bg-green-500/20 text-green-400'
                  : court.availabilityStatus === 'booked'
                  ? 'bg-red-500/20 text-red-400'
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {court.availabilityStatus}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {timeSlots.slice(0, 12).map((timeSlot) => {
                const isAvailable = court.availabilityStatus === 'available'
                const isBooked = court.availabilityStatus === 'booked'

                return (
                  <button
                    key={timeSlot}
                    onClick={() => handleTimeSlotClick(court.courtId, timeSlot)}
                    disabled={!isAvailable}
                    className={`p-2 text-xs font-medium rounded-md transition-colors ${
                      isAvailable
                        ? 'bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20'
                        : isBooked
                        ? 'bg-red-500/10 text-red-400 cursor-not-allowed border border-red-500/20'
                        : 'bg-yellow-500/10 text-yellow-400 cursor-not-allowed border border-yellow-500/20'
                    }`}
                  >
                    {timeSlot}
                  </button>
                )
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-surface/50">
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <div className="flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>{club?.location || 'Unknown location'}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{format(selectedDate, 'MMM dd')}</span>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {courts.length === 0 && (
        <div className="text-center py-8">
          <MapPin className="w-12 h-12 text-text-secondary mx-auto mb-3" />
          <p className="text-text-secondary">No courts available</p>
        </div>
      )}
    </div>
  )
}

