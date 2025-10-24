'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { BlogPost, Comment } from '@/types';
import { Button } from '@/components/ui/button';
import { Calendar, User, Tag, ArrowLeft } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatters';
import CommentSection from '@/components/blog/CommentSection';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export default function BlogPostPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data - in a real app, this would come from an API
  useEffect(() => {
    if (!slug) return;
    
    // Simulate API call
    setTimeout(() => {
      // Mock blog post data
      const mockPost: BlogPost = {
        id: '1',
        title: 'The History of Our Family Heritage',
        slug: 'the-history-of-our-family-heritage',
        excerpt: 'Discovering our roots and preserving our legacy for future generations.',
        content: `
          <p>Our family heritage is a tapestry woven through generations of tradition, culture, and stories that define who we are today. Understanding our roots helps us appreciate the sacrifices and achievements of those who came before us.</p>
          
          <h2>Early Beginnings</h2>
          <p>The earliest records of our family trace back to the 18th century, when our ancestors first settled in this region. They brought with them not just their belongings, but also their values, customs, and dreams for a better future.</p>
          
          <h2>Traditions and Values</h2>
          <p>Throughout the years, our family has maintained several key traditions that have been passed down through generations. These include our annual reunion gatherings, special recipes, and storytelling sessions that keep our history alive.</p>
          
          <h2>Preserving for the Future</h2>
          <p>As we move forward, it's crucial that we continue to document and preserve our family heritage. This website serves as a digital archive of our stories, ensuring that future generations will have access to their roots.</p>
        `,
        featuredImage: '/images/family-history.jpg',
        authorId: '1',
        publishDate: '2024-01-15',
        lastUpdated: '2024-01-15',
        tags: ['History', 'Tradition', 'Genealogy'],
        isPublished: true,
        viewCount: 128
      };

      // Mock comments data
      const mockComments: Comment[] = [
        {
          id: '1',
          content: 'This is such a wonderful way to preserve our family history!',
          authorId: '2',
          createdAt: '2024-01-16',
          updatedAt: '2024-01-16',
          isApproved: true,
          resourceId: '1',
          resourceType: 'blog'
        },
        {
          id: '3',
          content: 'Thank you, Sarah! We hope future generations will appreciate this effort.',
          authorId: '1',
          createdAt: '2024-01-16',
          updatedAt: '2024-01-16',
          isApproved: true,
          resourceId: '1',
          resourceType: 'blog',
          parentId: '1'
        },
        {
          id: '2',
          content: 'I would love to contribute some stories from my side of the family. How can I help?',
          authorId: '3',
          createdAt: '2024-01-17',
          updatedAt: '2024-01-17',
          isApproved: true,
          resourceId: '1',
          resourceType: 'blog'
        }
      ];

      setPost(mockPost);
      setComments(mockComments);
      setIsLoading(false);
    }, 800);
  }, [slug]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Post not found</h1>
          <p className="text-gray-600 mt-2">The blog post you&apos;re looking for doesn&apos;t exist.</p>
          <Button 
            onClick={() => router.push('/blog')} 
            className="mt-4"
            variant="outline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button 
        onClick={() => router.push('/blog')} 
        variant="ghost" 
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Blog
      </Button>

      <article className="mb-12">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
            <div className="flex items-center">
              <User className="mr-2 h-4 w-4" />
              <span>Author Name</span>
            </div>
            
            <div className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              <span>{formatDate(post.publishDate)}</span>
            </div>
            
            <div className="flex items-center">
              <span>⏱️ 5 min read</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                <Tag className="mr-1 h-3 w-3" />
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        {post.featuredImage && (
          <div className="mb-8 rounded-lg overflow-hidden">
            <Image 
              src={post.featuredImage} 
              alt={post.title} 
              className="w-full h-auto object-cover"
              width={800}
              height={400}
            />
          </div>
        )}

        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />
      </article>

      <section className="mt-12">
        <CommentSection 
          comments={comments} 
          onSubmit={async (content: string, parentId?: string) => {
            // In a real app, this would submit to an API
            console.log('New comment:', { content, parentId });
            // For demo purposes, we'll just show an alert
            alert('Comment submitted! In a real application, this would be sent to the server.');
          }}
        />
      </section>
    </div>
  );
}