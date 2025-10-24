import { AxiosError } from 'axios';

export interface ApiError {
  message: string;
  code?: string;
  field?: string;
}

export const handleApiError = (error: unknown): ApiError => {
  if (error instanceof AxiosError) {
    // Handle axios errors
    if (error.response?.data?.error) {
      return {
        message: error.response.data.error.message || 'An error occurred',
        code: error.response.data.error.code,
      };
    }
    
    // Handle HTTP status codes
    switch (error.response?.status) {
      case 400:
        return {
          message: 'Bad request. Please check your input.',
          code: 'BAD_REQUEST',
        };
      case 401:
        return {
          message: 'Unauthorized. Please log in.',
          code: 'UNAUTHORIZED',
        };
      case 403:
        return {
          message: 'Forbidden. You do not have permission to perform this action.',
          code: 'FORBIDDEN',
        };
      case 404:
        return {
          message: 'Resource not found.',
          code: 'NOT_FOUND',
        };
      case 422:
        return {
          message: 'Validation failed. Please check your input.',
          code: 'VALIDATION_ERROR',
        };
      case 500:
        return {
          message: 'Internal server error. Please try again later.',
          code: 'INTERNAL_ERROR',
        };
      default:
        return {
          message: error.message || 'An unknown error occurred',
          code: 'UNKNOWN_ERROR',
        };
    }
  }
  
  // Handle generic errors
  if (error instanceof Error) {
    return {
      message: error.message || 'An unknown error occurred',
      code: 'UNKNOWN_ERROR',
    };
  }
  
  // Handle string errors
  if (typeof error === 'string') {
    return {
      message: error,
      code: 'UNKNOWN_ERROR',
    };
  }
  
  // Handle unknown errors
  return {
    message: 'An unknown error occurred',
    code: 'UNKNOWN_ERROR',
  };
};

export const getErrorMessage = (error: unknown): string => {
  const apiError = handleApiError(error);
  return apiError.message;
};

export const isApiError = (error: unknown): error is ApiError => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error
  );
};