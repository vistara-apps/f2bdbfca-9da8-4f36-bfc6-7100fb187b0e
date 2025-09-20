'use client';

import { useState } from 'react';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { Court } from '../lib/types';

interface CourtBookingFormProps {
  court: Court;
  onSubmit: (bookingData: any) => void;
  onCancel: () => void;
}

export function CourtBookingForm({ court, onSubmit, onCancel }: CourtBookingFormProps) {
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.startTime || !formData.endTime) {
      alert('Please select start and end times');
      return;
    }

    const startTime = new Date(formData.startTime);
    const endTime = new Date(formData.endTime);

    if (startTime >= endTime) {
      alert('End time must be after start time');
      return;
    }

    const bookingData = {
      courtId: court.courtId,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      notes: formData.notes,
    };

    onSubmit(bookingData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Calculate total cost
  const calculateCost = () => {
    if (!formData.startTime || !formData.endTime || !court.hourlyRate) return 0;

    const start = new Date(formData.startTime);
    const end = new Date(formData.endTime);
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);

    return Math.max(1, Math.ceil(hours)) * court.hourlyRate;
  };

  return (
    <div className="card">
      <h2 className="heading text-text-primary mb-6">Book Court: {court.name}</h2>

      <div className="mb-4 p-3 bg-surface rounded-lg border border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Hourly Rate:</span>
          <span className="font-semibold text-text-primary">
            {court.hourlyRate} CZK/hour
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Start Time *
            </label>
            <input
              type="datetime-local"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              className="input w-full"
              min={new Date().toISOString().slice(0, 16)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              End Time *
            </label>
            <input
              type="datetime-local"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              className="input w-full"
              min={formData.startTime || new Date().toISOString().slice(0, 16)}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Notes (Optional)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="input w-full resize-none"
            rows={3}
            placeholder="Any special requests or notes for your booking"
          />
        </div>

        {formData.startTime && formData.endTime && court.hourlyRate && (
          <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between">
              <span className="text-text-primary font-medium">Total Cost:</span>
              <span className="text-xl font-bold text-primary">
                {calculateCost()} CZK
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-end space-x-3 pt-4">
          <SecondaryButton onClick={onCancel}>
            Cancel
          </SecondaryButton>
          <PrimaryButton
            type="submit"
            disabled={court.availabilityStatus !== 'available'}
          >
            {court.availabilityStatus === 'available' ? 'Book Court' : 'Court Unavailable'}
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
}

