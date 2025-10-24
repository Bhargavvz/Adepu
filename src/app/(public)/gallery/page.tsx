'use client';

import { useState, useEffect } from 'react';
import { Media, Album } from '@/types';
import ImageGrid from '@/components/gallery/ImageGrid';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function GalleryPage() {
  const [media, setMedia] = useState<Media[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for media and albums
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockAlbums: Album[] = [
        {
          id: '1',
          title: 'Family Reunions',
          description: 'Photos from our annual family gatherings',
          createdDate: '2023-01-15',
          creatorId: 'user1',
          isPrivate: false,
        },
        {
          id: '2',
          title: 'Wedding Celebrations',
          description: 'Memories from our family weddings',
          createdDate: '2023-05-20',
          creatorId: 'user2',
          isPrivate: false,
        },
        {
          id: '3',
          title: 'Holiday Traditions',
          description: 'Festive moments from our holiday celebrations',
          createdDate: '2023-12-25',
          creatorId: 'user3',
          isPrivate: false,
        },
      ];
      
      const mockMedia: Media[] = [
        {
          id: '1',
          title: 'Grandma\'s 80th Birthday',
          description: 'Family gathered to celebrate Grandma\'s milestone birthday',
          url: '/images/gallery1.jpg',
          thumbnailUrl: '/images/gallery1-thumb.jpg',
          type: 'image',
          uploadDate: '2023-07-15',
          uploaderId: 'user1',
          tags: ['birthday', 'family', 'celebration'],
          albumId: '1',
          peopleIds: ['person1', 'person2'],
          isApproved: true,
        },
        {
          id: '2',
          title: 'Summer Picnic 2023',
          description: 'Annual summer family picnic at the park',
          url: '/images/gallery2.jpg',
          thumbnailUrl: '/images/gallery2-thumb.jpg',
          type: 'image',
          uploadDate: '2023-06-20',
          uploaderId: 'user2',
          tags: ['picnic', 'summer', 'outdoor'],
          albumId: '1',
          peopleIds: ['person3', 'person4'],
          isApproved: true,
        },
        {
          id: '3',
          title: 'Sister\'s Wedding',
          description: 'Beautiful moments from Sarah and John\'s wedding',
          url: '/images/gallery3.jpg',
          thumbnailUrl: '/images/gallery3-thumb.jpg',
          type: 'image',
          uploadDate: '2023-05-15',
          uploaderId: 'user3',
          tags: ['wedding', 'celebration', 'love'],
          albumId: '2',
          peopleIds: ['person5', 'person6'],
          isApproved: true,
        },
        {
          id: '4',
          title: 'Christmas Morning',
          description: 'Opening presents on Christmas morning',
          url: '/images/gallery4.jpg',
          thumbnailUrl: '/images/gallery4-thumb.jpg',
          type: 'image',
          uploadDate: '2023-12-25',
          uploaderId: 'user1',
          tags: ['christmas', 'holiday', 'family'],
          albumId: '3',
          peopleIds: ['person1', 'person7'],
          isApproved: true,
        },
        {
          id: '5',
          title: 'Thanksgiving Feast',
          description: 'Preparing the traditional Thanksgiving meal',
          url: '/images/gallery5.jpg',
          thumbnailUrl: '/images/gallery5-thumb.jpg',
          type: 'image',
          uploadDate: '2023-11-23',
          uploaderId: 'user4',
          tags: ['thanksgiving', 'cooking', 'family'],
          albumId: '3',
          peopleIds: ['person8', 'person9'],
          isApproved: true,
        },
        {
          id: '6',
          title: 'New Year Celebration',
          description: 'Counting down to the new year',
          url: '/images/gallery6.jpg',
          thumbnailUrl: '/images/gallery6-thumb.jpg',
          type: 'image',
          uploadDate: '2023-12-31',
          uploaderId: 'user2',
          tags: ['newyear', 'celebration', 'party'],
          albumId: '3',
          peopleIds: ['person10', 'person11'],
          isApproved: true,
        },
      ];
      
      setAlbums(mockAlbums);
      setMedia(mockMedia);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleMediaClick = (mediaItem: Media) => {
    console.log('Media clicked:', mediaItem);
  };

  const handleAlbumClick = (album: Album) => {
    console.log('Album clicked:', album);
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Family Gallery</h1>
        <p className="text-muted-foreground">
          Cherished memories captured through the years
        </p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Photo Collection</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageGrid 
            media={media} 
            albums={albums} 
            onMediaClick={handleMediaClick}
            onAlbumClick={handleAlbumClick}
          />
        </CardContent>
      </Card>
    </div>
  );
}