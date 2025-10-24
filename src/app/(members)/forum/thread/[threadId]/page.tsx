'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ForumThread, ForumPost as ForumPostType } from '@/types';
import ForumPost from '@/components/forum/ForumPost';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Send } from 'lucide-react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

// Mock data - in a real app, this would come from an API
const mockThreads: Record<string, ForumThread> = {
  '101': {
    id: '101',
    title: 'Welcome to our Family Forum!',
    content: 'This is a place for all family members to connect and share. Feel free to introduce yourself and tell us about your family history!',
    authorId: '1',
    categoryId: '1',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    isPinned: true,
    isLocked: false,
    viewCount: 128,
    replyCount: 24,
    lastActivity: '2024-03-22'
  },
  '102': {
    id: '102',
    title: 'What are your favorite childhood memories?',
    content: 'Share some of your most cherished childhood memories with the family. What games did you play? What traditions did your family have?',
    authorId: '2',
    categoryId: '1',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-10',
    isPinned: false,
    isLocked: false,
    viewCount: 87,
    replyCount: 15,
    lastActivity: '2024-03-20'
  }
};

const mockPosts: Record<string, ForumPostType[]> = {
  '101': [
    {
      id: '1001',
      content: 'Thanks for creating this space! It\'s wonderful to connect with family members from different parts of the world.',
      authorId: '2',
      threadId: '101',
      createdAt: '2024-01-16',
      updatedAt: '2024-01-16',
      isApproved: true
    },
    {
      id: '1002',
      content: 'I agree! I\'ve been looking for a way to stay connected with everyone. This forum is a great idea.',
      authorId: '3',
      threadId: '101',
      parentId: '1001',
      createdAt: '2024-01-16',
      updatedAt: '2024-01-16',
      isApproved: true
    },
    {
      id: '1003',
      content: 'Welcome everyone! I\'m excited to see what discussions develop here.',
      authorId: '4',
      threadId: '101',
      createdAt: '2024-01-17',
      updatedAt: '2024-01-17',
      isApproved: true
    }
  ],
  '102': [
    {
      id: '2001',
      content: 'One of my favorite memories is helping my grandmother make her famous cookies every Sunday. The whole house would smell amazing!',
      authorId: '3',
      threadId: '102',
      createdAt: '2024-02-11',
      updatedAt: '2024-02-11',
      isApproved: true
    }
  ]
};

export default function ThreadPage() {
  const { threadId } = useParams();
  const router = useRouter();
  const [thread, setThread] = useState<ForumThread | null>(null);
  const [posts, setPosts] = useState<ForumPostType[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!threadId) return;
    
    // Simulate API call
    setTimeout(() => {
      const foundThread = mockThreads[threadId as string];
      const threadPosts = mockPosts[threadId as string] || [];
      
      setThread(foundThread || null);
      setPosts(threadPosts);
      setIsLoading(false);
    }, 500);
  }, [threadId]);

  const handleSubmitPost = () => {
    if (!newPostContent.trim()) return;
    
    // In a real app, this would submit to an API
    alert('Post submitted! In a real application, this would be sent to the server.');
    setNewPostContent('');
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (!thread) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Thread not found</h1>
          <p className="text-gray-600 mt-2">The forum thread you&apos;re looking for doesn&apos;t exist.</p>
          <Button 
            onClick={() => router.push('/forum')} 
            className="mt-4"
            variant="outline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Forum
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        onClick={() => router.push(`/forum/${thread.categoryId}`)} 
        variant="ghost" 
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Category
      </Button>
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{thread.title}</h1>
          {thread.isLocked && (
            <span className="inline-block mt-2 px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
              Locked
            </span>
          )}
        </div>
        
        {/* Original Post */}
        <ForumPost 
          post={{
            id: `${thread.id}-op`,
            content: thread.content,
            authorId: thread.authorId,
            threadId: thread.id,
            createdAt: thread.createdAt,
            updatedAt: thread.updatedAt,
            isApproved: true
          }} 
          isOriginalPost={true} 
        />
        
        {/* Replies */}
        <div className="space-y-4">
          {posts.map(post => (
            <ForumPost key={post.id} post={post} />
          ))}
        </div>
        
        {/* Reply Form */}
        {!thread.isLocked && (
          <div className="mt-8 p-6 bg-muted rounded-lg">
            <h3 className="text-lg font-medium mb-4">Post a Reply</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="reply" className="sr-only">Your Reply</Label>
                <Textarea
                  id="reply"
                  placeholder="Write your reply..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  rows={4}
                />
              </div>
              <div className="flex justify-end">
                <Button 
                  onClick={handleSubmitPost}
                  disabled={!newPostContent.trim()}
                >
                  <Send className="mr-2 h-4 w-4" />
                  Post Reply
                </Button>
              </div>
            </div>
          </div>
        )}
        
        {thread.isLocked && (
          <div className="text-center py-6 text-muted-foreground">
            This thread is locked. No new replies can be posted.
          </div>
        )}
      </div>
    </div>
  );
}