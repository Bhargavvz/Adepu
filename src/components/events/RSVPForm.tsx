'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Rsvp } from '@/types';
import { useNotification } from '@/contexts/NotificationContext';
import { rsvpSchema } from '@/lib/utils/validation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CheckCircle, HelpCircle, XCircle } from 'lucide-react';

type RSVPFormValues = z.infer<typeof rsvpSchema>;

interface RSVPFormProps {
  eventId: string;
  initialRSVP: Rsvp | null;
  onSubmit: (data: RSVPFormValues) => Promise<void>;
}

const RSVPForm = ({ initialRSVP, onSubmit }: RSVPFormProps) => {
  const { addNotification } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  
  const form = useForm<RSVPFormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      status: initialRSVP?.status || 'maybe',
      guestCount: initialRSVP?.guestCount || 1,
      dietaryRestrictions: initialRSVP?.dietaryRestrictions || '',
    },
  });
  
  const handleSubmit = async (data: RSVPFormValues) => {
    try {
      setIsLoading(true);
      await onSubmit(data);
      addNotification({
        type: 'success',
        message: 'RSVP submitted successfully!',
      });
    } catch (error: unknown) {
      addNotification({
        type: 'error',
        message: (error as Error).message || 'Failed to submit RSVP. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'going':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'not-going':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <HelpCircle className="h-5 w-5 text-yellow-500" />;
    }
  };
  
  return (
    <div className="rounded-lg border bg-background p-6">
      <h3 className="text-xl font-bold mb-4">RSVP for this Event</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Will you attend?</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(field.value)}
                        <SelectValue placeholder="Select attendance status" />
                      </div>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="going">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        Going
                      </div>
                    </SelectItem>
                    <SelectItem value="maybe">
                      <div className="flex items-center gap-2">
                        <HelpCircle className="h-5 w-5 text-yellow-500" />
                        Maybe
                      </div>
                    </SelectItem>
                    <SelectItem value="not-going">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-5 w-5 text-red-500" />
                        Not Going
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="guestCount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number of Guests</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    min="0" 
                    max="10" 
                    {...field} 
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="dietaryRestrictions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dietary Restrictions</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Any dietary restrictions or preferences?"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Submitting...' : 'Submit RSVP'}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default RSVPForm;