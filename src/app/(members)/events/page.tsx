'use client';

import { useState, useEffect } from 'react';
import { Event } from '@/types';
import EventCard from '@/components/events/EventCard';
import Calendar from '@/components/events/Calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, List, Plus } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import Link from 'next/link';

export default function EventsPage() {
  const { addNotification } = useNotification();
  const [events, setEvents] = useState<Event[]>([]);
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for events
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockEvents: Event[] = [
        {
          id: '1',
          title: 'Family Reunion 2023',
          description: 'Annual family gathering at the lake house. Bring your swimsuits!',
          startDate: '2023-08-15T10:00:00Z',
          endDate: '2023-08-15T18:00:00Z',
          location: 'Lake House, Michigan',
          hostId: 'user1',
          isPrivate: false,
          maxAttendees: 50,
          imageUrl: '/images/event1.jpg',
        },
        {
          id: '2',
          title: 'Grandma\'s Birthday Party',
          description: 'Celebrating Grandma\'s 85th birthday with cake and stories.',
          startDate: '2023-09-22T14:00:00Z',
          endDate: '2023-09-22T20:00:00Z',
          location: 'Grandma\'s House, California',
          hostId: 'user2',
          isPrivate: true,
          imageUrl: '/images/event2.jpg',
        },
        {
          id: '3',
          title: 'Thanksgiving Dinner',
          description: 'Traditional Thanksgiving feast with all the trimmings.',
          startDate: '2023-11-23T12:00:00Z',
          endDate: '2023-11-23T16:00:00Z',
          location: 'Family Home, New York',
          hostId: 'user3',
          isPrivate: false,
          imageUrl: '/images/event3.jpg',
        },
        {
          id: '4',
          title: 'Christmas Caroling',
          description: 'Join us for holiday caroling around the neighborhood.',
          startDate: '2023-12-20T18:00:00Z',
          endDate: '2023-12-20T20:00:00Z',
          location: 'Downtown Square',
          hostId: 'user4',
          isPrivate: false,
        },
        {
          id: '5',
          title: 'New Year\'s Eve Party',
          description: 'Ring in the new year with family and friends.',
          startDate: '2023-12-31T20:00:00Z',
          endDate: '2024-01-01T02:00:00Z',
          location: 'Community Center',
          hostId: 'user5',
          isPrivate: false,
          imageUrl: '/images/event5.jpg',
        },
      ];
      
      setEvents(mockEvents);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleRSVP = (eventId: string, status: 'going' | 'maybe' | 'not-going') => {
    addNotification({
      type: 'success',
      message: `RSVP recorded as ${status} for event!`,
    });
  };

  const handleEventClick = (event: Event) => {
    console.log('Event clicked:', event);
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Family Events</h1>
          <p className="text-muted-foreground">
            Stay connected with upcoming family gatherings and celebrations
          </p>
        </div>
        <Button asChild>
          <Link href="/events/create">
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Link>
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              Upcoming Events
            </CardTitle>
            
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'calendar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('calendar')}
              >
                <CalendarIcon className="h-4 w-4 mr-2" />
                Calendar
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4 mr-2" />
                List
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === 'calendar' ? (
            <Calendar events={events} onEventClick={handleEventClick} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map(event => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  onRSVP={handleRSVP}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}