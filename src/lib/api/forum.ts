import apiClient from './client';
import { ForumCategory, ForumThread, ForumPost } from '@/types';

export interface CreateThreadData {
  title: string;
  content: string;
  categoryId: string;
}

export interface CreatePostData {
  content: string;
  threadId: string;
  parentId?: string;
}

class ForumService {
  async getCategories(): Promise<ForumCategory[]> {
    const response = await apiClient.getForumCategories();
    return response.data;
  }

  async getThreads(categoryId: string): Promise<ForumThread[]> {
    const response = await apiClient.getForumThreads(categoryId);
    return response.data;
  }

  async getThreadById(threadId: string): Promise<ForumThread> {
    const response = await apiClient.getForumThreadById(threadId);
    return response.data;
  }

  async createThread(data: CreateThreadData): Promise<ForumThread> {
    const response = await apiClient.createForumThread(data);
    return response.data;
  }

  async getPosts(threadId: string): Promise<ForumPost[]> {
    const response = await apiClient.getForumPosts(threadId);
    return response.data;
  }

  async createPost(data: CreatePostData): Promise<ForumPost> {
    const response = await apiClient.createForumPost(data);
    return response.data;
  }
}

const forumService = new ForumService();
export default forumService;