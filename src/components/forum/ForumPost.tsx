'use client';

import { ForumPost as ForumPostType } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, Reply } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';

interface ForumPostProps {
  post: ForumPostType;
  isOriginalPost?: boolean;
}

const ForumPost = ({ post, isOriginalPost = false }: ForumPostProps) => {
  return (
    <Card className={isOriginalPost ? "" : "ml-8"}>
      <CardHeader>
        <div className="flex items-start gap-3">
          <Avatar className="h-10 w-10 mt-1">
            <AvatarImage src="/images/user.jpg" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium">Author Name</span>
              {isOriginalPost && (
                <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                  OP
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{formatDate(post.createdAt)}</span>
              {post.updatedAt !== post.createdAt && (
                <span>(edited)</span>
              )}
            </div>
          </div>
          
          <button className="text-muted-foreground hover:text-primary">
            <Reply className="h-4 w-4" />
          </button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="prose prose-sm max-w-none">
          <p>{post.content}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ForumPost;