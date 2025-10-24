import axios, { 
  AxiosInstance, 
  AxiosRequestConfig, 
  AxiosResponse, 
  AxiosError,
  InternalAxiosRequestConfig
} from 'axios';
import { 
  User, 
  Media, 
  BlogPost, 
  Comment, 
  Event, 
  Rsvp, 
  Recipe, 
  ForumCategory, 
  ForumThread, 
  ForumPost 
} from '@/types';

// Auth interfaces
interface LoginData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

interface ResetPasswordData {
  token: string;
  password: string;
}

interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

interface RsvpData {
  status: 'going' | 'maybe' | 'not-going';
  guestCount: number;
  dietaryRestrictions?: string;
}

// Generic API response interface
interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api',
      timeout: 10000,
      withCredentials: true,
    });

    this.initializeInterceptors();
  }

  private initializeInterceptors() {
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Add auth token to headers if available
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('authToken');
          if (token && config.headers) {
            config.headers['Authorization'] = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error: AxiosError) => {
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error: AxiosError) => {
        // Handle common error cases
        if (error.response?.status === 401) {
          // Unauthorized - redirect to login
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
        
        if (error.response?.status === 403) {
          // Forbidden - show error message
          console.error('Access forbidden');
        }
        
        if (error.response?.status === 500) {
          // Server error - show generic error message
          console.error('Server error occurred');
        }
        
        return Promise.reject(error);
      }
    );
  }

  // Generic request methods
  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.get<T>(url, config);
  }

  public async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.post<T>(url, data, config);
  }

  public async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.put<T>(url, data, config);
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.delete<T>(url, config);
  }

  // Auth methods
  public async login(email: string, password: string, rememberMe: boolean): Promise<AxiosResponse<ApiResponse<{ token: string; user: User }>>> {
    return this.post<ApiResponse<{ token: string; user: User }>>('/auth/login', { email, password, rememberMe });
  }

  public async register(userData: RegisterData): Promise<AxiosResponse<ApiResponse<{ token: string; user: User }>>> {
    return this.post<ApiResponse<{ token: string; user: User }>>('/auth/register', userData);
  }

  public async logout(): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.post<ApiResponse<void>>('/auth/logout');
  }

  public async forgotPassword(email: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.post<ApiResponse<void>>('/auth/forgot-password', { email });
  }

  public async resetPassword(token: string, password: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.post<ApiResponse<void>>('/auth/reset-password', { token, password });
  }

  // User methods
  public async getCurrentUser(): Promise<AxiosResponse<ApiResponse<User>>> {
    return this.get<ApiResponse<User>>('/users/me');
  }

  public async updateUser(userData: Partial<User>): Promise<AxiosResponse<ApiResponse<User>>> {
    return this.put<ApiResponse<User>>('/users/me', userData);
  }

  public async changePassword(currentPassword: string, newPassword: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.post<ApiResponse<void>>('/users/change-password', { currentPassword, newPassword });
  }

  // Media methods
  public async uploadMedia(formData: FormData): Promise<AxiosResponse<ApiResponse<Media>>> {
    return this.post<ApiResponse<Media>>('/media/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  public async getMedia(page: number = 1, limit: number = 20): Promise<AxiosResponse<ApiResponse<{ data: Media[]; totalCount: number }>>> {
    return this.get<ApiResponse<{ data: Media[]; totalCount: number }>>(`/media?page=${page}&limit=${limit}`);
  }

  public async getMediaById(id: string): Promise<AxiosResponse<ApiResponse<Media>>> {
    return this.get<ApiResponse<Media>>(`/media/${id}`);
  }

  public async deleteMedia(id: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.delete<ApiResponse<void>>(`/media/${id}`);
  }

  // Blog methods
  public async getBlogPosts(page: number = 1, limit: number = 10): Promise<AxiosResponse<ApiResponse<{ data: BlogPost[]; totalCount: number }>>> {
    return this.get<ApiResponse<{ data: BlogPost[]; totalCount: number }>>(`/blog?page=${page}&limit=${limit}`);
  }

  public async getBlogPostBySlug(slug: string): Promise<AxiosResponse<ApiResponse<BlogPost>>> {
    return this.get<ApiResponse<BlogPost>>(`/blog/slug/${slug}`);
  }

  public async createBlogPost(postData: Partial<BlogPost>): Promise<AxiosResponse<ApiResponse<BlogPost>>> {
    return this.post<ApiResponse<BlogPost>>('/blog', postData);
  }

  public async updateBlogPost(id: string, postData: Partial<BlogPost>): Promise<AxiosResponse<ApiResponse<BlogPost>>> {
    return this.put<ApiResponse<BlogPost>>(`/blog/${id}`, postData);
  }

  public async deleteBlogPost(id: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.delete<ApiResponse<void>>(`/blog/${id}`);
  }

  // Comments methods
  public async getComments(resourceId: string, resourceType: string): Promise<AxiosResponse<ApiResponse<Comment[]>>> {
    return this.get<ApiResponse<Comment[]>>(`/comments?resourceId=${resourceId}&resourceType=${resourceType}`);
  }

  public async createComment(commentData: Partial<Comment>): Promise<AxiosResponse<ApiResponse<Comment>>> {
    return this.post<ApiResponse<Comment>>('/comments', commentData);
  }

  public async deleteComment(id: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.delete<ApiResponse<void>>(`/comments/${id}`);
  }

  // Events methods
  public async getEvents(): Promise<AxiosResponse<ApiResponse<Event[]>>> {
    return this.get<ApiResponse<Event[]>>('/events');
  }

  public async getEventById(id: string): Promise<AxiosResponse<ApiResponse<Event>>> {
    return this.get<ApiResponse<Event>>(`/events/${id}`);
  }

  public async createEvent(eventData: Partial<Event>): Promise<AxiosResponse<ApiResponse<Event>>> {
    return this.post<ApiResponse<Event>>('/events', eventData);
  }

  public async updateEvent(id: string, eventData: Partial<Event>): Promise<AxiosResponse<ApiResponse<Event>>> {
    return this.put<ApiResponse<Event>>(`/events/${id}`, eventData);
  }

  public async deleteEvent(id: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.delete<ApiResponse<void>>(`/events/${id}`);
  }

  public async rsvpToEvent(eventId: string, rsvpData: RsvpData): Promise<AxiosResponse<ApiResponse<Rsvp>>> {
    return this.post<ApiResponse<Rsvp>>(`/events/${eventId}/rsvp`, rsvpData);
  }

  // Recipes methods
  public async getRecipes(page: number = 1, limit: number = 10): Promise<AxiosResponse<ApiResponse<{ data: Recipe[]; totalCount: number }>>> {
    return this.get<ApiResponse<{ data: Recipe[]; totalCount: number }>>(`/recipes?page=${page}&limit=${limit}`);
  }

  public async getRecipeById(id: string): Promise<AxiosResponse<ApiResponse<Recipe>>> {
    return this.get<ApiResponse<Recipe>>(`/recipes/${id}`);
  }

  public async createRecipe(recipeData: Partial<Recipe>): Promise<AxiosResponse<ApiResponse<Recipe>>> {
    return this.post<ApiResponse<Recipe>>('/recipes', recipeData);
  }

  public async updateRecipe(id: string, recipeData: Partial<Recipe>): Promise<AxiosResponse<ApiResponse<Recipe>>> {
    return this.put<ApiResponse<Recipe>>(`/recipes/${id}`, recipeData);
  }

  public async deleteRecipe(id: string): Promise<AxiosResponse<ApiResponse<void>>> {
    return this.delete<ApiResponse<void>>(`/recipes/${id}`);
  }

  // Forum methods
  public async getForumCategories(): Promise<AxiosResponse<ApiResponse<ForumCategory[]>>> {
    return this.get<ApiResponse<ForumCategory[]>>('/forum/categories');
  }

  public async getForumThreads(categoryId: string): Promise<AxiosResponse<ApiResponse<ForumThread[]>>> {
    return this.get<ApiResponse<ForumThread[]>>(`/forum/categories/${categoryId}/threads`);
  }

  public async getForumThreadById(threadId: string): Promise<AxiosResponse<ApiResponse<ForumThread>>> {
    return this.get<ApiResponse<ForumThread>>(`/forum/threads/${threadId}`);
  }

  public async createForumThread(threadData: Partial<ForumThread>): Promise<AxiosResponse<ApiResponse<ForumThread>>> {
    return this.post<ApiResponse<ForumThread>>('/forum/threads', threadData);
  }

  public async getForumPosts(threadId: string): Promise<AxiosResponse<ApiResponse<ForumPost[]>>> {
    return this.get<ApiResponse<ForumPost[]>>(`/forum/threads/${threadId}/posts`);
  }

  public async createForumPost(postData: Partial<ForumPost>): Promise<AxiosResponse<ApiResponse<ForumPost>>> {
    return this.post<ApiResponse<ForumPost>>('/forum/posts', postData);
  }
}

const apiClient = new ApiClient();
export default apiClient;