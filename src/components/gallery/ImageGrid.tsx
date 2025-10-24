'use client';

import { useState, useEffect, useMemo } from 'react';
import { Media, Album } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useNotification } from '@/contexts/NotificationContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, Grid, List, Heart, Download, Share2 } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils/formatters';
import Lightbox from './Lightbox';
import AlbumCard from './AlbumCard';
import Image from 'next/image';

interface ImageGridProps {
  media: Media[];
  albums: Album[];
  onMediaClick: (media: Media) => void;
  onAlbumClick: (album: Album) => void;
}

const ImageGrid = ({ media, albums, onMediaClick, onAlbumClick }: ImageGridProps) => {
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAlbum, setSelectedAlbum] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [filteredMedia, setFilteredMedia] = useState<Media[]>(media);
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Get unique years for filter
  const years = Array.from(new Set(media.map(m => new Date(m.uploadDate).getFullYear())))
    .sort((a, b) => b - a);

  // Get unique tags for filter
  const tags = Array.from(new Set(media.flatMap(m => m.tags)))
    .sort();

  // Filter media based on search and filters using useMemo
  const filteredMediaMemo = useMemo(() => {
    let result = media;
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(m => 
        m.title.toLowerCase().includes(term) ||
        m.description?.toLowerCase().includes(term) ||
        m.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    // Apply album filter
    if (selectedAlbum !== 'all') {
      result = result.filter(m => m.albumId === selectedAlbum);
    }
    
    // Apply year filter
    if (selectedYear !== 'all') {
      result = result.filter(m => new Date(m.uploadDate).getFullYear().toString() === selectedYear);
    }
    
    // Apply tag filter
    if (selectedTag !== 'all') {
      result = result.filter(m => m.tags.includes(selectedTag));
    }
    
    return result;
  }, [media, searchTerm, selectedAlbum, selectedYear, selectedTag]);

  useEffect(() => {
    setFilteredMedia(filteredMediaMemo);
  }, [filteredMediaMemo]);

  const handleMediaClick = (mediaItem: Media) => {
    setSelectedMedia(mediaItem);
    setIsLightboxOpen(true);
    onMediaClick(mediaItem);
  };

  const handleDownload = (mediaItem: Media) => {
    addNotification({
      type: 'info',
      message: `Downloading ${mediaItem.title}...`,
    });
    // Download functionality would be implemented here
  };

  const handleShare = (mediaItem: Media) => {
    addNotification({
      type: 'info',
      message: `Sharing ${mediaItem.title}...`,
    });
    // Share functionality would be implemented here
  };

  const handleLike = (mediaItem: Media) => {
    addNotification({
      type: 'info',
      message: `Liked ${mediaItem.title}!`,
    });
    // Like functionality would be implemented here
  };

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search media..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Select value={selectedAlbum} onValueChange={setSelectedAlbum}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All albums" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All albums</SelectItem>
              {albums.map(album => (
                <SelectItem key={album.id} value={album.id}>
                  {album.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="All years" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All years</SelectItem>
              {years.map(year => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={selectedTag} onValueChange={setSelectedTag}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="All tags" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All tags</SelectItem>
              {tags.map(tag => (
                <SelectItem key={tag} value={tag}>
                  {tag}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button
            variant="outline"
            size="icon"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      
      {/* Albums */}
      {albums.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Albums</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {albums.map(album => (
              <AlbumCard 
                key={album.id} 
                album={album} 
                onClick={() => onAlbumClick(album)}
              />
            ))}
          </div>
        </div>
      )}
      
      {/* Media Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Media</h2>
          <p className="text-muted-foreground">
            {filteredMedia.length} {filteredMedia.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        
        {filteredMedia.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No media found matching your criteria</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredMedia.map(mediaItem => (
              <Card 
                key={mediaItem.id} 
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleMediaClick(mediaItem)}
              >
                <div className="relative aspect-square">
                  {mediaItem.thumbnailUrl ? (
                    <div className="h-full w-full">
                      <Image 
                        src={mediaItem.thumbnailUrl} 
                        alt={mediaItem.title} 
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-full w-full bg-muted flex items-center justify-center">
                      <span className="text-muted-foreground">
                        {mediaItem.type === 'video' ? 'Video' : 'Image'}
                      </span>
                    </div>
                  )}
                  {mediaItem.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="h-12 w-12 rounded-full bg-white/80 flex items-center justify-center">
                        <div className="h-0 w-0 border-y-8 border-y-transparent border-l-12 border-l-black"></div>
                      </div>
                    </div>
                  )}
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium truncate">{mediaItem.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatRelativeDate(mediaItem.uploadDate)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMedia.map(mediaItem => (
              <Card key={mediaItem.id} className="overflow-hidden">
                <div className="flex">
                  <div className="relative w-32 aspect-square">
                    {mediaItem.thumbnailUrl ? (
                      <div className="h-full w-full">
                        <Image 
                          src={mediaItem.thumbnailUrl} 
                          alt={mediaItem.title} 
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-full w-full bg-muted flex items-center justify-center">
                        <span className="text-muted-foreground">
                          {mediaItem.type === 'video' ? 'Video' : 'Image'}
                        </span>
                      </div>
                    )}
                    {mediaItem.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <div className="h-8 w-8 rounded-full bg-white/80 flex items-center justify-center">
                          <div className="h-0 w-0 border-y-4 border-y-transparent border-l-6 border-l-black"></div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 p-4">
                    <h3 className="font-medium">{mediaItem.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {mediaItem.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {mediaItem.tags.map(tag => (
                        <span key={tag} className="text-xs bg-muted px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col items-center gap-2">
                    <Button size="icon" variant="ghost" onClick={(e) => {
                      e.stopPropagation();
                      handleLike(mediaItem);
                    }}>
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(mediaItem);
                    }}>
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={(e) => {
                      e.stopPropagation();
                      handleShare(mediaItem);
                    }}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
      
      {/* Lightbox */}
      {selectedMedia && (
        <Lightbox
          media={selectedMedia}
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
          onDownload={() => handleDownload(selectedMedia)}
          onShare={() => handleShare(selectedMedia)}
        />
      )}
    </div>
  );
};

export default ImageGrid;