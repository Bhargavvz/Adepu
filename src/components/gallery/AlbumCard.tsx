'use client';

import { Album } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface AlbumCardProps {
  album: Album;
  onClick: () => void;
}

const AlbumCard = ({ album, onClick }: AlbumCardProps) => {
  return (
    <Card 
      className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="relative aspect-square">
        {album.coverImageId ? (
          <div className="h-full w-full relative">
            <Image 
              src={`/images/album-${album.id}.jpg`} 
              alt={album.title} 
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="h-full w-full bg-muted flex items-center justify-center">
            <ImageIcon className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-medium truncate">{album.title}</h3>
          <p className="text-xs opacity-90 mt-1">
            {new Date(album.createdDate).toLocaleDateString()}
          </p>
        </div>
      </div>
      <CardContent className="p-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {album.description || 'No description'}
        </p>
      </CardContent>
    </Card>
  );
};

export default AlbumCard;