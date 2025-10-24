import apiClient from './client';
import { Media, Album } from '@/types';

export interface MediaUploadData {
  file: File;
  title: string;
  description?: string;
  albumId?: string;
  isPrivate: boolean;
  tags?: string[];
}

class MediaService {
  async uploadMedia(data: MediaUploadData): Promise<Media> {
    const formData = new FormData();
    formData.append('file', data.file);
    formData.append('title', data.title);
    if (data.description) formData.append('description', data.description);
    if (data.albumId) formData.append('albumId', data.albumId);
    formData.append('isPrivate', data.isPrivate.toString());
    if (data.tags) formData.append('tags', data.tags.join(','));

    const response = await apiClient.uploadMedia(formData);
    return response.data;
  }

  async getMedia(page: number = 1, limit: number = 20): Promise<{ media: Media[]; totalCount: number }> {
    const response = await apiClient.getMedia(page, limit);
    return response.data;
  }

  async getMediaById(id: string): Promise<Media> {
    const response = await apiClient.getMediaById(id);
    return response.data;
  }

  async deleteMedia(id: string): Promise<void> {
    await apiClient.deleteMedia(id);
  }

  async getAlbums(): Promise<Album[]> {
    // This would be a separate API call in a real implementation
    // For now, we'll return mock data
    return [
      {
        id: '1',
        title: 'Family Reunion 2024',
        description: 'Photos from our annual family reunion',
        createdDate: '2024-01-15',
        creatorId: '1',
        isPrivate: false
      },
      {
        id: '2',
        title: 'Wedding Anniversary',
        description: 'Celebrating 25 years of marriage',
        createdDate: '2024-02-10',
        creatorId: '2',
        isPrivate: true
      }
    ];
  }
}

const mediaService = new MediaService();
export default mediaService;