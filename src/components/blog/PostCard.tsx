'use client';

import Link from 'next/link';
import { BlogPost } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, Tag } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import Image from 'next/image';

interface PostCardProps {
  post: BlogPost;
}

// Simple text truncation function
const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      {post.featuredImage && (
        <div className="h-48 relative">
          <Image 
            src={post.featuredImage} 
            alt={post.title} 
            className="h-full w-full object-cover"
            width={400}
            height={200}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        </div>
      )}
      
      <CardHeader>
        <CardTitle className="line-clamp-2">{post.title}</CardTitle>
      </CardHeader>
      
      <CardContent>
        <p className="text-muted-foreground line-clamp-3">
          {truncateText(post.excerpt, 150)}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map(tag => (
            <span 
              key={tag} 
              className="inline-flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded"
            >
              <Tag className="h-3 w-3" />
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/images/author.jpg" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">Author Name</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(post.publishDate)}</span>
            </div>
          </div>
        </div>
        
        <Button variant="outline" asChild>
          <Link href={`/blog/${post.slug}`}>Read More</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PostCard;