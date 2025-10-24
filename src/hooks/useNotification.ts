import { useNotification as useNotificationContext } from '@/contexts/NotificationContext';

export const useNotification = () => {
  const context = useNotificationContext();
  return context;
};