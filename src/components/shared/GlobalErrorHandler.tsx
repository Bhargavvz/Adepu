'use client';

import { useEffect } from 'react';
import { useNotification } from '@/hooks/useNotification';

interface GlobalErrorHandlerProps {
  children: React.ReactNode;
}

const GlobalErrorHandler = ({ children }: GlobalErrorHandlerProps) => {
  const { addNotification } = useNotification();

  useEffect(() => {
    // Handle unhandled promise rejections
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      console.error('Unhandled promise rejection:', event.reason);
      addNotification({
        title: 'Error',
        message: 'An unexpected error occurred. Please try again.',
        type: 'error',
      });
    };

    // Handle uncaught errors
    const handleUncaughtError = (event: ErrorEvent) => {
      console.error('Uncaught error:', event.error);
      addNotification({
        title: 'Error',
        message: 'An unexpected error occurred. Please try again.',
        type: 'error',
      });
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    window.addEventListener('error', handleUncaughtError);

    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      window.removeEventListener('error', handleUncaughtError);
    };
  }, [addNotification]);

  return <>{children}</>;
};

export default GlobalErrorHandler;