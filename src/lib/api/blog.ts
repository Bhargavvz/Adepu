import apiClient from './client';
import { BlogPost, Comment } from '@/types';

export interface CreateBlogPostData {
  title: string;
  content: string;
  excerpt: string;
  featuredImage?: string;
  tags: string[];
  isPublished: boolean;
}

export interface UpdateBlogPostData extends Partial<CreateBlogPostData> {
  // This interface extends Partial<CreateBlogPostData> to make all properties optional
  // No additional properties needed
  id?: string; // Add id property for updates
}

class BlogService {
  async getBlogPosts(page: number = 1, limit: number = 10): Promise<{ posts: BlogPost[]; totalCount: number }> {
    const response = await apiClient.getBlogPosts(page, limit);
    return {
      posts: response.data.data,
      totalCount: response.data.totalCount
    };
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost> {
    const response = await apiClient.getBlogPostBySlug(slug);
    return response.data;
  }

  async createBlogPost(data: CreateBlogPostData): Promise<BlogPost> {
    const response = await apiClient.createBlogPost(data);
    return response.data;
  }

  async updateBlogPost(id: string, data: UpdateBlogPostData): Promise<BlogPost> {
    const response = await apiClient.updateBlogPost(id, data);
    return response.data;
  }

  async deleteBlogPost(id: string): Promise<void> {
    await apiClient.deleteBlogPost(id);
  }

  async getComments(postId: string): Promise<Comment[]> {
    const response = await apiClient.getComments(postId, 'blog');
    return response.data;
  }

  async createComment(postId: string, content: string, parentId?: string): Promise<Comment> {
    const response = await apiClient.createComment({
      content,
      resourceId: postId,
      resourceType: 'blog',
      parentId
    });
    return response.data;
  }

  async deleteComment(commentId: string): Promise<void> {
    await apiClient.deleteComment(commentId);
  }
}

const blogService = new BlogService();
export default blogService;