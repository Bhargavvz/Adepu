'use client';

import Link from 'next/link';
import { Event } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import Image from 'next/image';

interface EventCardProps {
  event: Event;
}

const EventCard = ({ event }: EventCardProps) => {
  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);
  const isSameDay = startDate.toDateString() === endDate.toDateString();

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      {event.imageUrl && (
        <div className="h-48 relative">
          <Image 
            src={event.imageUrl} 
            alt={event.title} 
            className="h-full w-full object-cover"
            width={400}
            height={200}
          />
        </div>
      )}
      
      <CardHeader>
        <CardTitle className="line-clamp-2">{event.title}</CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">
                {formatDate(event.startDate)}
              </p>
              {!isSameDay && (
                <p className="text-xs text-muted-foreground">
                  to {formatDate(event.endDate)}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-sm">{event.location}</p>
          </div>
          
          <div className="flex items-start gap-2">
            <Users className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-sm">
              {event.maxAttendees ? `${event.maxAttendees} max attendees` : 'No limit'}
            </p>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button variant="outline" asChild className="w-full">
          <Link href={`/events/${event.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EventCard;