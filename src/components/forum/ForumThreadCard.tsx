'use client';

import { ForumThread } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Eye, Clock, Pin, Lock } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import Link from 'next/link';

interface ForumThreadCardProps {
  thread: ForumThread;
}

const ForumThreadCard = ({ thread }: ForumThreadCardProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start gap-3">
          <Avatar className="h-10 w-10 mt-1">
            <AvatarImage src="/images/user.jpg" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {thread.isPinned && (
                <Pin className="h-4 w-4 text-primary" />
              )}
              {thread.isLocked && (
                <Lock className="h-4 w-4 text-muted-foreground" />
              )}
              <CardTitle className="text-lg">
                <Link 
                  href={`/forum/thread/${thread.id}`} 
                  className="hover:text-primary transition-colors"
                >
                  {thread.title}
                </Link>
              </CardTitle>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>Author Name</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{formatDate(thread.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex justify-between items-center">
          <p className="text-muted-foreground line-clamp-2">
            {thread.content.substring(0, 150)}...
          </p>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              <span>{thread.replyCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{thread.viewCount}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ForumThreadCard;