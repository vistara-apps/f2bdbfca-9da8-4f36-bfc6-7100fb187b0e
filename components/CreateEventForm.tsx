'use client';

import { useState } from 'react';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';
import { mockClubs } from '../lib/mock-data';

interface CreateEventFormProps {
  onSubmit: (eventData: any) => void;
  onCancel: () => void;
}

export function CreateEventForm({ onSubmit, onCancel }: CreateEventFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    clubId: '',
    maxPlayers: 16,
    registrationFee: '',
    skillLevel: 'mixed',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.startTime || !formData.endTime || !formData.location || !formData.clubId) {
      alert('Please fill in all required fields');
      return;
    }

    const eventData = {
      ...formData,
      registrationFee: formData.registrationFee ? parseInt(formData.registrationFee) : undefined,
    };

    onSubmit(eventData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="card">
      <h2 className="heading text-text-primary mb-6">Create New Event</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Event Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="input w-full"
            placeholder="Enter event name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="input w-full resize-none"
            rows={3}
            placeholder="Describe your event"
          />
        </div>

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
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Location *
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="input w-full"
            placeholder="Enter event location"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Club *
          </label>
          <select
            name="clubId"
            value={formData.clubId}
            onChange={handleChange}
            className="input w-full"
            required
          >
            <option value="">Select a club</option>
            {mockClubs.map(club => (
              <option key={club.clubId} value={club.clubId}>
                {club.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Max Players
            </label>
            <input
              type="number"
              name="maxPlayers"
              value={formData.maxPlayers}
              onChange={handleChange}
              className="input w-full"
              min="2"
              max="32"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Registration Fee (CZK)
            </label>
            <input
              type="number"
              name="registrationFee"
              value={formData.registrationFee}
              onChange={handleChange}
              className="input w-full"
              min="0"
              placeholder="Optional"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Skill Level
            </label>
            <select
              name="skillLevel"
              value={formData.skillLevel}
              onChange={handleChange}
              className="input w-full"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="professional">Professional</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-4">
          <SecondaryButton onClick={onCancel}>
            Cancel
          </SecondaryButton>
          <PrimaryButton type="submit">
            Create Event
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
}

