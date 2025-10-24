import { useState, useCallback } from 'react';
import { Media } from '@/types';

interface UploadState {
  progress: number;
  isUploading: boolean;
  error: string | null;
}

export function useMediaUpload() {
  const [state, setState] = useState<UploadState>({
    progress: 0,
    isUploading: false,
    error: null,
  });

  const uploadFiles = useCallback(async (files: File[], onProgress?: (progress: number) => void) => {
    setState({
      progress: 0,
      isUploading: true,
      error: null,
    });

    try {
      // In a real implementation, you would upload files one by one or in batches
      // and update progress accordingly
      const uploadedFiles: Media[] = [];
      
      for (let i = 0; i < files.length; i++) {
        // Simulate progress updates
        const progress = Math.round(((i + 1) / files.length) * 100);
        setState(prev => ({
          ...prev,
          progress,
        }));
        
        if (onProgress) {
          onProgress(progress);
        }
        
        // In a real app, you would upload each file here
        // const uploadedFile = await mediaService.uploadMedia(fileData);
        // uploadedFiles.push(uploadedFile);
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setState({
        progress: 100,
        isUploading: false,
        error: null,
      });
      
      return uploadedFiles;
    } catch (error) {
      setState({
        progress: 0,
        isUploading: false,
        error: (error as Error).message || 'Upload failed',
      });
      
      throw error;
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      progress: 0,
      isUploading: false,
      error: null,
    });
  }, []);

  return {
    ...state,
    uploadFiles,
    reset,
  };
}