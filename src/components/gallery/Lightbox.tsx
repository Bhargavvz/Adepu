'use client';

import { useState, useEffect } from 'react';
import { Media } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X, Download, Share2, ChevronLeft, ChevronRight, Heart, MessageCircle } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils/formatters';
import Image from 'next/image';

interface LightboxProps {
  media: Media;
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
  onShare: () => void;
}

const Lightbox = ({ media, isOpen, onClose, onDownload, onShare }: LightboxProps) => {
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState('');

  const handlePrev = () => {
    // Navigation to previous media would be implemented here
  };

  const handleNext = () => {
    // Navigation to next media would be implemented here
  };

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      // Submit comment functionality would be implemented here
      setComment('');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] p-0 overflow-hidden">
        <div className="flex flex-col h-[90vh]">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">{media.title}</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          {/* Media Content */}
          <div className="flex flex-1 overflow-hidden">
            {/* Media Display */}
            <div className="flex-1 flex items-center justify-center bg-black relative">
              {media.type === 'image' ? (
                <div className="relative h-full w-full">
                  <Image 
                    src={media.url} 
                    alt={media.title} 
                    fill
                    className="object-contain"
                  />
                </div>
              ) : (
                <video 
                  src={media.url} 
                  controls 
                  className="max-h-full max-w-full"
                />
              )}
              
              {/* Navigation Arrows */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                onClick={handlePrev}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                onClick={handleNext}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
            
            {/* Sidebar */}
            <div className="w-80 border-l flex flex-col">
              {/* Media Info */}
              <div className="p-4 border-b">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{media.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {formatRelativeDate(media.uploadDate)}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={handleLike}>
                    <Heart className={`h-5 w-5 ${liked ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                </div>
                
                {media.description && (
                  <p className="mt-3 text-sm">{media.description}</p>
                )}
                
                {media.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {media.tags.map(tag => (
                      <span key={tag} className="text-xs bg-muted px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Actions */}
              <div className="p-4 border-b flex gap-2">
                <Button variant="outline" size="sm" onClick={onDownload}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm" onClick={onShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
              
              {/* Comments */}
              <div className="flex-1 overflow-y-auto">
                <div className="p-4 border-b">
                  <h4 className="font-medium flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Comments
                  </h4>
                </div>
                
                <div className="p-4 space-y-4">
                  {/* Mock comments */}
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-medium">U</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">User Name</span>
                          <span className="text-xs text-muted-foreground">2 days ago</span>
                        </div>
                        <p className="text-sm mt-1">This is such a beautiful family photo!</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-medium">A</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">Another User</span>
                          <span className="text-xs text-muted-foreground">1 day ago</span>
                        </div>
                        <p className="text-sm mt-1">I remember this day so fondly!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Comment Form */}
              <div className="p-4 border-t">
                <form onSubmit={handleCommentSubmit} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button type="submit" size="sm" disabled={!comment.trim()}>
                    Post
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Lightbox;