import apiClient from './client';
import { Event, Rsvp } from '@/types';

export interface CreateEventData {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  isPrivate: boolean;
  maxAttendees?: number;
  rsvpDeadline?: string;
  imageUrl?: string;
}

export interface UpdateEventData extends Partial<CreateEventData> {
  // This interface extends Partial<CreateEventData> to make all properties optional
  // No additional properties needed
  id?: string; // Add id property for updates
}

export interface RsvpData {
  status: 'going' | 'maybe' | 'not-going';
  guestCount: number;
  dietaryRestrictions?: string;
}

class EventService {
  async getEvents(): Promise<Event[]> {
    const response = await apiClient.getEvents();
    return response.data;
  }

  async getEventById(id: string): Promise<Event> {
    const response = await apiClient.getEventById(id);
    return response.data;
  }

  async createEvent(data: CreateEventData): Promise<Event> {
    const response = await apiClient.createEvent(data);
    return response.data;
  }

  async updateEvent(id: string, data: UpdateEventData): Promise<Event> {
    const response = await apiClient.updateEvent(id, data);
    return response.data;
  }

  async deleteEvent(id: string): Promise<void> {
    await apiClient.deleteEvent(id);
  }

  async rsvpToEvent(eventId: string, data: RsvpData): Promise<Rsvp> {
    const response = await apiClient.rsvpToEvent(eventId, data);
    return response.data;
  }

  async getRsvpsForEvent(eventId: string): Promise<Rsvp[]> {
    // This would be a separate API endpoint in a real implementation
    // For now, we'll return mock data
    return [
      {
        id: '1',
        eventId: eventId,
        userId: '1',
        status: 'going',
        guestCount: 2,
        timestamp: '2024-03-15'
      },
      {
        id: '2',
        eventId: eventId,
        userId: '2',
        status: 'maybe',
        guestCount: 1,
        timestamp: '2024-03-16'
      }
    ];
  }
}

const eventService = new EventService();
export default eventService;