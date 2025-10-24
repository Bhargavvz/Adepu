import apiClient from './client';
import { User } from '@/types';

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Password reset request data
export interface PasswordResetRequestData {
  email: string;
}

// Password reset data
export interface PasswordResetData {
  token: string;
  password: string;
}

// Two-factor authentication data
export interface TwoFactorData {
  code: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.login(
      credentials.email, 
      credentials.password, 
      credentials.rememberMe
    );
    return response.data;
  }

  async register(userData: RegisterData): Promise<AuthResponse> {
    const response = await apiClient.register(userData);
    return response.data;
  }

  async logout(): Promise<void> {
    await apiClient.logout();
  }

  async forgotPassword(email: string): Promise<void> {
    await apiClient.forgotPassword(email);
  }

  async resetPassword(data: ResetPasswordData): Promise<void> {
    await apiClient.resetPassword(data.token, data.password);
  }

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.getCurrentUser();
    return response.data;
  }

  // Utility methods
  setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  }

  removeAuthToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  }

  getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken');
    }
    return null;
  }

  isAuthenticated(): boolean {
    const token = this.getAuthToken();
    return !!token;
  }
}

const authService = new AuthService();
export default authService;

// Export functions for direct use in components
export const requestPasswordReset = async (data: PasswordResetRequestData): Promise<void> => {
  await authService.forgotPassword(data.email);
};

export const resetPassword = async (data: PasswordResetData): Promise<void> => {
  await authService.resetPassword(data);
};

export const verifyTwoFactor = async (data: TwoFactorData): Promise<void> => {
  // This would be implemented in a real application
  // For now, we'll just simulate a successful verification
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 500);
  });
};