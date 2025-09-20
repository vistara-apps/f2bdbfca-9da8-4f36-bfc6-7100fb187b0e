'use client';

import { useState, useEffect } from 'react';
import { FrameHeader } from '../components/FrameHeader';
import { BottomNavigation } from '../components/BottomNavigation';
import { UserProfileCard } from '../components/UserProfileCard';
import { EventCard } from '../components/EventCard';
import { CourtAvailabilityGrid } from '../components/CourtAvailabilityGrid';
import { CreatePostInput } from '../components/CreatePostInput';
import { SocialFeed } from '../components/SocialFeed';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { CreateEventForm } from '../components/CreateEventForm';
import { CourtBookingForm } from '../components/CourtBookingForm';
import { SponsorshipCard } from '../components/SponsorshipCard';
import { mockUsers, mockEvents, mockPosts, mockCourts, mockSponsors } from '../lib/mock-data';
import { Post, Event, Court } from '../lib/types';
import { generateId } from '../lib/utils';
import { TrendingUp, Users, Calendar, MapPin, Plus, Heart } from 'lucide-react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('home');
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [courts, setCourts] = useState<Court[]>(mockCourts);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [showBookCourt, setShowBookCourt] = useState<Court | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // API Integration Functions
  const createPost = async (content: string, imageUrl?: string) => {
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: '1', // Current user
          content,
          imageUrl,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        setPosts([result.data, ...posts]);
      }
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const likePost = async (postId: string) => {
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'like' }),
      });

      if (response.ok) {
        const result = await response.json();
        setPosts(posts.map(post =>
          post.postId === postId ? result.data : post
        ));
      }
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const joinEvent = async (eventId: string) => {
    try {
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        const result = await response.json();
        setEvents(events.map(event =>
          event.eventId === eventId ? result.data : event
        ));
      }
    } catch (error) {
      console.error('Failed to join event:', error);
    }
  };

  const createEvent = async (eventData: any) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData),
      });

      if (response.ok) {
        const result = await response.json();
        setEvents([result.data, ...events]);
        setShowCreateEvent(false);
      }
    } catch (error) {
      console.error('Failed to create event:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const bookCourt = async (bookingData: any) => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: '1', // Current user
          ...bookingData,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        alert('Court booked successfully!');
        setShowBookCourt(null);
        // In a real app, you might want to refresh court availability
      }
    } catch (error) {
      console.error('Failed to book court:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreatePost = (content: string, imageUrl?: string) => {
    createPost(content, imageUrl);
  };

  const handleLikePost = (postId: string) => {
    likePost(postId);
  };

  const handleJoinEvent = (eventId: string) => {
    joinEvent(eventId);
  };

  const handleCreateEvent = (eventData: any) => {
    createEvent(eventData);
  };

  const handleBookCourt = (bookingData: any) => {
    bookCourt(bookingData);
  };

  const handleContactSponsor = (sponsorId: string) => {
    alert(`Contacting sponsor ${sponsorId}...`);
    // In a real app, this would open email or contact form
  };

  const renderHomeTab = () => (
    <div className="space-y-6 pb-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-6 border border-gray-700">
        <h2 className="display text-text-primary mb-2">Welcome to RallyUp</h2>
        <p className="body text-text-secondary mb-4">
          Connect, Play, Thrive: Your All-in-One Nohejbal Hub
        </p>
        <div className="flex flex-wrap gap-3">
          <PrimaryButton onClick={() => setActiveTab('discover')}>
            Find Games
          </PrimaryButton>
          <SecondaryButton onClick={() => setActiveTab('events')}>
            Browse Events
          </SecondaryButton>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary">150+</div>
          <div className="text-sm text-text-secondary">Active Players</div>
        </div>
        <div className="card text-center">
          <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-text-primary">25</div>
          <div className="text-sm text-text-secondary">Events This Week</div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="heading text-text-primary">Upcoming Events</h3>
          <button 
            onClick={() => setActiveTab('events')}
            className="text-primary text-sm font-medium hover:underline"
          >
            View All
          </button>
        </div>
        <div className="space-y-4">
          {mockEvents.filter(event => event.status === 'upcoming').slice(0, 2).map(event => (
            <EventCard 
              key={event.eventId} 
              event={event} 
              onJoin={handleJoinEvent}
            />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="heading text-text-primary mb-4">Recent Activity</h3>
        <SocialFeed 
          posts={posts.slice(0, 3)} 
          onLike={handleLikePost}
        />
      </div>
    </div>
  );

  const renderDiscoverTab = () => (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="heading text-text-primary">Discover Players</h2>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <MapPin className="w-4 h-4" />
          <span>Prague Area</span>
        </div>
      </div>

      <div className="space-y-4">
        {mockUsers.map(user => (
          <UserProfileCard key={user.userId} user={user} variant="detailed" />
        ))}
      </div>

      <div className="text-center">
        <SecondaryButton>Load More Players</SecondaryButton>
      </div>
    </div>
  );

  const renderEventsTab = () => (
    <div className="space-y-6 pb-20">
      {showCreateEvent ? (
        <CreateEventForm
          onSubmit={handleCreateEvent}
          onCancel={() => setShowCreateEvent(false)}
        />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="heading text-text-primary">Events</h2>
            <PrimaryButton
              onClick={() => setShowCreateEvent(true)}
              disabled={isLoading}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Event
            </PrimaryButton>
          </div>

          <div className="flex space-x-2 mb-4">
            <button className="btn-primary text-sm">Upcoming</button>
            <button className="btn-secondary text-sm">Past</button>
            <button className="btn-secondary text-sm">My Events</button>
          </div>

          <div className="space-y-4">
            {events.map(event => (
              <EventCard
                key={event.eventId}
                event={event}
                variant={event.status === 'upcoming' ? 'upcoming' : 'past'}
                onJoin={event.status === 'upcoming' ? handleJoinEvent : undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );

  const renderCommunityTab = () => (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="heading text-text-primary">Community</h2>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Users className="w-4 h-4" />
          <span>1.2k members</span>
        </div>
      </div>

      <CreatePostInput onPost={handleCreatePost} />
      
      <SocialFeed 
        posts={posts} 
        onLike={handleLikePost}
      />
    </div>
  );

  const renderProfileTab = () => (
    <div className="space-y-6 pb-20">
      {showBookCourt ? (
        <CourtBookingForm
          court={showBookCourt}
          onSubmit={handleBookCourt}
          onCancel={() => setShowBookCourt(null)}
        />
      ) : (
        <>
          <UserProfileCard user={mockUsers[0]} variant="detailed" />

          <div className="grid grid-cols-2 gap-4">
            <div className="card text-center">
              <div className="text-2xl font-bold text-text-primary">12</div>
              <div className="text-sm text-text-secondary">Games Played</div>
            </div>
            <div className="card text-center">
              <div className="text-2xl font-bold text-text-primary">8</div>
              <div className="text-sm text-text-secondary">Events Joined</div>
            </div>
          </div>

          <CourtAvailabilityGrid
            courts={courts}
            onBookCourt={(court) => setShowBookCourt(court)}
          />

          <div className="space-y-3">
            <PrimaryButton className="w-full">Edit Profile</PrimaryButton>
            <SecondaryButton className="w-full">Settings</SecondaryButton>
          </div>
        </>
      )}
    </div>
  );

  const renderSponsorsTab = () => (
    <div className="space-y-6 pb-20">
      <div className="text-center mb-6">
        <h2 className="heading text-text-primary mb-2">Sponsorship Opportunities</h2>
        <p className="body text-text-secondary">
          Connect with local businesses and sponsors to support your nohejbal activities
        </p>
      </div>

      <div className="space-y-4">
        {mockSponsors.map(sponsor => (
          <SponsorshipCard
            key={sponsor.sponsorId}
            sponsor={sponsor}
            onContact={handleContactSponsor}
          />
        ))}
      </div>

      <div className="card bg-primary/5 border-primary/20">
        <div className="text-center">
          <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="heading text-text-primary mb-2">Become a Sponsor</h3>
          <p className="body text-text-secondary mb-4">
            Interested in sponsoring nohejbal events or clubs? Get in touch with us to explore partnership opportunities.
          </p>
          <PrimaryButton>Contact Us</PrimaryButton>
        </div>
      </div>
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return renderHomeTab();
      case 'discover':
        return renderDiscoverTab();
      case 'events':
        return renderEventsTab();
      case 'community':
        return renderCommunityTab();
      case 'sponsors':
        return renderSponsorsTab();
      case 'profile':
        return renderProfileTab();
      default:
        return renderHomeTab();
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <FrameHeader />
      <main className="container py-6">
        {renderActiveTab()}
      </main>
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
