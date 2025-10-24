'use client';

import { useNotification } from '@/contexts/NotificationContext';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { X } from 'lucide-react';

const Notification = () => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 w-full max-w-sm">
      {notifications.map((notification) => (
        <div 
          key={notification.id} 
          className="relative"
        >
          <Alert 
            variant={notification.type === 'error' ? 'destructive' : 'default'}
            className="pr-10"
          >
            {notification.title && (
              <AlertTitle>{notification.title}</AlertTitle>
            )}
            <AlertDescription>{notification.message}</AlertDescription>
          </Alert>
          <button
            onClick={() => removeNotification(notification.id)}
            className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Notification;