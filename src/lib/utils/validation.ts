import * as z from 'zod';

// Login Schema
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  rememberMe: z.boolean().optional(),
});

// Registration Schema
export const registerSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
});

// Password Reset Request Schema
export const passwordResetRequestSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

// Password Reset Schema
export const passwordResetSchema = z.object({
  token: z.string(),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Two-Factor Authentication Schema
export const twoFactorSchema = z.object({
  code: z.string().length(6, 'Code must be 6 digits'),
});

// RSVP Schema
export const rsvpSchema = z.object({
  status: z.enum(['going', 'maybe', 'not-going']),
  guestCount: z.number().min(0).max(10),
  dietaryRestrictions: z.string().optional(),
});

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateMinLength = (value: string, minLength: number): boolean => {
  return value.length >= minLength;
};

export const validateMaxLength = (value: string, maxLength: number): boolean => {
  return value.length <= maxLength;
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone);
};

// Validation for form fields
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const validateFormField = (
  value: string,
  rules: {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    custom?: (value: string) => boolean;
  }
): ValidationResult => {
  const errors: string[] = [];

  if (rules.required && !validateRequired(value)) {
    errors.push('This field is required');
  }

  if (rules.minLength && !validateMinLength(value, rules.minLength)) {
    errors.push(`Minimum length is ${rules.minLength} characters`);
  }

  if (rules.maxLength && !validateMaxLength(value, rules.maxLength)) {
    errors.push(`Maximum length is ${rules.maxLength} characters`);
  }

  if (rules.pattern && !rules.pattern.test(value)) {
    errors.push('Invalid format');
  }

  if (rules.custom && !rules.custom(value)) {
    errors.push('Invalid value');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};