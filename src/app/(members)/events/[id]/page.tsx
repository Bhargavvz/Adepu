'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Event, Rsvp } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, MapPin, Users, User } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import RSVPForm from '@/components/events/RSVPForm';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { z } from 'zod';
import { rsvpSchema } from '@/lib/utils/validation';
import Link from 'next/link';
import Image from 'next/image';

type RSVPFormValues = z.infer<typeof rsvpSchema>;

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [rsvp, setRsvp] = useState<Rsvp | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for event
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockEvent: Event = {
        id: id as string,
        title: 'Family Reunion 2023',
        description: 'Join us for our annual family reunion at the beautiful lake house! We\'ll have swimming, barbecues, and plenty of family time. Don\'t forget to bring your swimsuit and a dish to share. Kids and pets are welcome!',
        startDate: '2023-08-15T10:00:00Z',
        endDate: '2023-08-15T18:00:00Z',
        location: 'Lake House, 123 Lakeview Drive, Michigan',
        hostId: 'user1',
        isPrivate: false,
        maxAttendees: 50,
        imageUrl: '/images/event-detail.jpg',
      };
      
      const mockRsvp: Rsvp = {
        id: 'rsvp1',
        eventId: id as string,
        userId: 'current-user',
        status: 'going',
        guestCount: 2,
        dietaryRestrictions: 'Vegetarian',
        timestamp: '2023-07-20T14:30:00Z',
      };
      
      setEvent(mockEvent);
      setRsvp(mockRsvp);
      setIsLoading(false);
    }, 1000);
  }, [id]);

  const handleRSVPSubmit = async (data: RSVPFormValues) => {
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setRsvp({
          id: 'rsvp1',
          eventId: id as string,
          userId: 'current-user',
          status: data.status,
          guestCount: data.guestCount,
          dietaryRestrictions: data.dietaryRestrictions,
          timestamp: new Date().toISOString(),
        });
        resolve();
      }, 1000);
    });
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

  if (!event) {
    return (
      <div className="container py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Event Not Found</h1>
          <p className="text-muted-foreground mt-2">
            The event you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/events">Back to Events</Link>
          </Button>
        </div>
      </div>
    );
  }

  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);
  const isSameDay = startDate.toDateString() === endDate.toDateString();

  return (
    <div className="container py-8">
      <div className="mb-6">
        <Button variant="outline" asChild>
          <Link href="/events">← Back to Events</Link>
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Event Header */}
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">{event.title}</CardTitle>
            </CardHeader>
            <CardContent>
              {event.imageUrl && (
                <div className="aspect-video rounded-lg overflow-hidden mb-6">
                  <Image 
                    src={event.imageUrl} 
                    alt={event.title} 
                    className="h-full w-full object-cover"
                    width={800}
                    height={400}
                  />
                </div>
              )}
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">
                      {formatDate(event.startDate)}
                    </p>
                    {!isSameDay && (
                      <p className="text-muted-foreground">
                        to {formatDate(event.endDate)}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <p>{event.location}</p>
                </div>
                
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Hosted by</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/images/host.jpg" />
                        <AvatarFallback>H</AvatarFallback>
                      </Avatar>
                      <span>John Doe</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Event Description */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-line">
                {event.description}
              </p>
            </CardContent>
          </Card>
          
          {/* Attendees */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Attendees
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={`/images/attendee${i + 1}.jpg`} />
                      <AvatarFallback>
                        {i % 2 === 0 ? 'U' : 'A'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs mt-1">User {i + 1}</span>
                  </div>
                ))}
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-lg font-medium">+8</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          {/* RSVP Form */}
          <RSVPForm 
            eventId={event.id} 
            initialRSVP={rsvp} 
            onSubmit={handleRSVPSubmit} 
          />
          
          {/* Event Details */}
          <Card>
            <CardHeader>
              <CardTitle>Event Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max Attendees</span>
                <span>{event.maxAttendees || 'Unlimited'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Privacy</span>
                <span>{event.isPrivate ? 'Private' : 'Public'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created</span>
                <span>{formatDate(event.startDate)}</span>
              </div>
            </CardContent>
          </Card>
          
          {/* Share Event */}
          <Card>
            <CardHeader>
              <CardTitle>Share Event</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  Copy Link
                </Button>
                <Button variant="outline" className="flex-1">
                  Invite
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}