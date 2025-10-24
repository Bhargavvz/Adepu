'use client';

import { ForumCategory, ForumThread } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Clock } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import Link from 'next/link';

interface ForumCategoryCardProps {
  category: ForumCategory;
  threadCount: number;
  latestThread?: ForumThread;
}

const ForumCategoryCard = ({ category, threadCount, latestThread }: ForumCategoryCardProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle>
          <Link 
            href={`/forum/${category.id}`} 
            className="hover:text-primary transition-colors"
          >
            {category.name}
          </Link>
        </CardTitle>
        <p className="text-muted-foreground text-sm">{category.description}</p>
      </CardHeader>
      
      <CardContent>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MessageCircle className="h-4 w-4" />
            <span>{threadCount} threads</span>
          </div>
          
          {latestThread && (
            <div className="text-sm">
              <p className="font-medium line-clamp-1">
                <Link 
                  href={`/forum/thread/${latestThread.id}`} 
                  className="hover:text-primary transition-colors"
                >
                  {latestThread.title}
                </Link>
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                <Clock className="h-3 w-3" />
                <span>{formatDate(latestThread.lastActivity)}</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ForumCategoryCard;