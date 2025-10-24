'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Upload, Tag, AlertCircle } from 'lucide-react';
import DragDropUpload from '@/components/shared/DragDropUpload';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function MediaUploadPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [album, setAlbum] = useState('');
  const [tags, setTags] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFilesSelected = (selectedFiles: File[]) => {
    setFiles(selectedFiles);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert('Please select files to upload');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate API call
    setTimeout(() => {
      clearInterval(interval);
      setIsUploading(false);
      alert('Files uploaded successfully!');
      // Reset form
      setFiles([]);
      setTitle('');
      setDescription('');
      setAlbum('');
      setTags('');
    }, 2500);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Upload Media</h1>
        <p className="text-muted-foreground">
          Share your family photos and videos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Files to Upload</CardTitle>
            </CardHeader>
            <CardContent>
              <DragDropUpload 
                onFilesSelected={handleFilesSelected} 
                accept="image/*,video/*" 
                maxFiles={20} 
              />
              
              {files.length > 0 && (
                <Alert className="mt-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Heads up!</AlertTitle>
                  <AlertDescription>
                    You&apos;ve selected {files.length} file{files.length !== 1 ? 's' : ''} for upload. 
                    Total size: {Math.round(files.reduce((acc, file) => acc + file.size, 0) / 1024 / 1024 * 100) / 100} MB.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Upload Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Add a title to your upload"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your media"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="album">Album</Label>
                  <Select value={album} onValueChange={setAlbum}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select or create an album" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="family-reunion-2024">Family Reunion 2024</SelectItem>
                      <SelectItem value="wedding-anniversary">Wedding Anniversary</SelectItem>
                      <SelectItem value="new-year-2024">New Year 2024</SelectItem>
                      <SelectItem value="new-album">+ Create New Album</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="tags">Tags</Label>
                  <div className="flex">
                    <Input
                      id="tags"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      placeholder="Add tags (comma separated)"
                      className="rounded-r-none"
                    />
                    <Button variant="outline" className="rounded-l-none border-l-0">
                      <Tag className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Tags help others find your media
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Private Upload</h3>
                    <p className="text-sm text-muted-foreground">
                      Only visible to family members
                    </p>
                  </div>
                  <Switch
                    checked={isPrivate}
                    onCheckedChange={setIsPrivate}
                  />
                </div>

                <div className="pt-4">
                  <Button 
                    className="w-full" 
                    onClick={handleUpload}
                    disabled={isUploading || files.length === 0}
                  >
                    {isUploading ? (
                      <>
                        <Upload className="mr-2 h-4 w-4 animate-spin" />
                        Uploading... {uploadProgress}%
                      </>
                    ) : (
                      <>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Media
                      </>
                    )}
                  </Button>
                  
                  {isUploading && (
                    <div className="mt-4">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}