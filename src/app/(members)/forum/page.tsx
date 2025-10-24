'use client';

import { ForumCategory, ForumThread } from '@/types';
import ForumCategoryCard from '@/components/forum/ForumCategoryCard';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

// Mock data - in a real app, this would come from an API
const mockCategories: ForumCategory[] = [
  {
    id: '1',
    name: 'General Discussion',
    description: 'Talk about anything related to our family heritage and history',
    order: 1,
    icon: '💬'
  },
  {
    id: '2',
    name: 'Recipes Exchange',
    description: 'Share family recipes and cooking tips',
    order: 2,
    icon: '👨‍🍳'
  },
  {
    id: '3',
    name: 'Genealogy Research',
    description: 'Discuss family history research and discoveries',
    order: 3,
    icon: '📚'
  },
  {
    id: '4',
    name: 'Event Planning',
    description: 'Plan and discuss upcoming family events and reunions',
    order: 4,
    icon: '🎉'
  }
];

// Mock threads data
const mockThreads: Record<string, {thread: ForumThread, count: number}[]> = {
  '1': [
    {
      thread: {
        id: '101',
        title: 'Welcome to our Family Forum!',
        content: 'This is a place for all family members to connect and share.',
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
      count: 24
    },
    {
      thread: {
        id: '102',
        title: 'What are your favorite childhood memories?',
        content: 'Share some of your most cherished childhood memories with the family.',
        authorId: '2',
        categoryId: '1',
        createdAt: '2024-02-10',
        updatedAt: '2024-02-10',
        isPinned: false,
        isLocked: false,
        viewCount: 87,
        replyCount: 15,
        lastActivity: '2024-03-20'
      },
      count: 15
    }
  ],
  '2': [
    {
      thread: {
        id: '201',
        title: 'Grandma\'s Secret Biryani Recipe',
        content: 'I finally got Grandma to share her secret biryani recipe!',
        authorId: '3',
        categoryId: '2',
        createdAt: '2024-01-20',
        updatedAt: '2024-01-20',
        isPinned: false,
        isLocked: false,
        viewCount: 210,
        replyCount: 32,
        lastActivity: '2024-03-18'
      },
      count: 32
    }
  ],
  '3': [
    {
      thread: {
        id: '301',
        title: 'New Documents Found in the Archives',
        content: 'I discovered some fascinating documents in our family archives.',
        authorId: '4',
        categoryId: '3',
        createdAt: '2024-03-01',
        updatedAt: '2024-03-01',
        isPinned: false,
        isLocked: false,
        viewCount: 65,
        replyCount: 8,
        lastActivity: '2024-03-15'
      },
      count: 8
    }
  ],
  '4': [
    {
      thread: {
        id: '401',
        title: 'Planning for the Annual Family Reunion',
        content: 'Let\'s start planning for our annual family reunion this summer.',
        authorId: '1',
        categoryId: '4',
        createdAt: '2024-03-10',
        updatedAt: '2024-03-10',
        isPinned: true,
        isLocked: false,
        viewCount: 92,
        replyCount: 17,
        lastActivity: '2024-03-22'
      },
      count: 17
    }
  ]
};

export default function ForumPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Family Forum</h1>
          <p className="text-muted-foreground">
            Connect with family members and share your thoughts
          </p>
        </div>
        
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Thread
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockCategories.map(category => {
          const threads = mockThreads[category.id] || [];
          const latestThread = threads.length > 0 ? threads[0].thread : undefined;
          const threadCount = threads.reduce((sum, t) => sum + t.count, 0);
          
          return (
            <ForumCategoryCard 
              key={category.id}
              category={category}
              threadCount={threadCount}
              latestThread={latestThread}
            />
          );
        })}
      </div>
    </div>
  );
}