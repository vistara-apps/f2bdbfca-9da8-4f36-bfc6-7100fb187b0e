import { CourtAvailabilityGridProps } from '../lib/types';
import { Clock, DollarSign, Calendar } from 'lucide-react';
import { PrimaryButton } from './PrimaryButton';

export function CourtAvailabilityGrid({
  courts,
  variant = 'daily',
  selectedDate = new Date(),
  onBookCourt
}: CourtAvailabilityGridProps) {
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500 hover:bg-green-600';
      case 'occupied':
        return 'bg-red-500 cursor-not-allowed';
      case 'maintenance':
        return 'bg-yellow-500 cursor-not-allowed';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'occupied':
        return 'Occupied';
      case 'maintenance':
        return 'Maintenance';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="heading text-text-primary">Court Availability</h3>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Clock className="w-4 h-4" />
          <span>{selectedDate.toLocaleDateString()}</span>
        </div>
      </div>

      <div className="space-y-4">
        {courts.map((court) => (
          <div key={court.courtId} className="border border-gray-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-semibold text-text-primary">{court.name}</h4>
                <div className="flex items-center space-x-4 text-sm text-text-secondary mt-1">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${getAvailabilityColor(court.availabilityStatus).split(' ')[0]}`}>
                    {getStatusText(court.availabilityStatus)}
                  </span>
                  {court.hourlyRate && (
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-3 h-3" />
                      <span>{court.hourlyRate} CZK/hour</span>
                    </div>
                  )}
                </div>
              </div>
              {court.availabilityStatus === 'available' && onBookCourt && (
                <PrimaryButton
                  onClick={() => onBookCourt(court)}
                  className="text-xs"
                >
                  <Calendar className="w-3 h-3 mr-1" />
                  Book
                </PrimaryButton>
              )}
            </div>

            {variant === 'daily' && (
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    className={`p-2 rounded text-xs font-medium text-white transition-colors duration-200 ${
                      court.availabilityStatus === 'available' 
                        ? 'bg-green-500 hover:bg-green-600' 
                        : 'bg-gray-600 cursor-not-allowed'
                    }`}
                    disabled={court.availabilityStatus !== 'available'}
                  >
                    {time}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center space-x-4 text-xs">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-text-secondary">Available</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-text-secondary">Occupied</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span className="text-text-secondary">Maintenance</span>
        </div>
      </div>
    </div>
  );
}
