'use client';

import { useState, useRef, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, X, Image, FileText, Film } from 'lucide-react';
import ImageComponent from 'next/image';

interface FileWithPreview extends File {
  preview: string;
}

interface DragDropUploadProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
}

const DragDropUpload = ({ 
  onFilesSelected, 
  accept = 'image/*,video/*', 
  maxFiles = 10 
}: DragDropUploadProps) => {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((fileList: FileList) => {
    const newFiles = Array.from(fileList).slice(0, maxFiles - files.length);
    
    const filesWithPreviews = newFiles.map(file => 
      Object.assign(file, {
        preview: URL.createObjectURL(file)
      })
    ) as FileWithPreview[];

    setFiles(prev => [...prev, ...filesWithPreviews]);
    onFilesSelected([...files, ...filesWithPreviews]);
  }, [files, maxFiles, onFilesSelected]);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    const removedFile = newFiles.splice(index, 1)[0];
    URL.revokeObjectURL(removedFile.preview);
    setFiles(newFiles);
    onFilesSelected(newFiles);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return <Image className="h-4 w-4" />;
    } else if (file.type.startsWith('video/')) {
      return <Film className="h-4 w-4" />;
    } else {
      return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div>
      <Card 
        className={`border-2 border-dashed ${isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <CardContent className="p-8 text-center">
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileInputChange}
            accept={accept}
            multiple
          />
          
          <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">
            {isDragActive ? 'Drop files here' : 'Drag and drop files here'}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            or
          </p>
          <Button 
            type="button" 
            variant="outline" 
            className="mt-4"
            onClick={triggerFileInput}
          >
            Browse Files
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">
            Supports images and videos. Max {maxFiles} files.
          </p>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-medium mb-3">Selected Files</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {files.map((file, index) => (
              <div key={index} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden border">
                  {file.type.startsWith('image/') ? (
                    <div className="h-full w-full relative">
                      <ImageComponent 
                        src={file.preview} 
                        alt={file.name} 
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center bg-muted">
                      {getFileIcon(file)}
                      <span className="mt-2 text-xs text-center px-2 truncate w-full">
                        {file.name}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-destructive text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeFile(index)}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DragDropUpload;