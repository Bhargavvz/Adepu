'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ForumCategory, ForumThread } from '@/types';
import ForumThreadCard from '@/components/forum/ForumThreadCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, ArrowLeft } from 'lucide-react';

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

const mockThreads: Record<string, ForumThread[]> = {
  '1': [
    {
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
    {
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
    {
      id: '103',
      title: 'Family Photos from the 1950s',
      content: 'I found some amazing photos from the 1950s in our archives.',
      authorId: '3',
      categoryId: '1',
      createdAt: '2024-03-05',
      updatedAt: '2024-03-05',
      isPinned: false,
      isLocked: false,
      viewCount: 56,
      replyCount: 9,
      lastActivity: '2024-03-18'
    }
  ],
  '2': [
    {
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
    {
      id: '202',
      title: 'Traditional Desserts for Diwali',
      content: 'What are your family\'s traditional desserts for Diwali?',
      authorId: '4',
      categoryId: '2',
      createdAt: '2024-02-28',
      updatedAt: '2024-02-28',
      isPinned: false,
      isLocked: false,
      viewCount: 78,
      replyCount: 14,
      lastActivity: '2024-03-15'
    }
  ],
  '3': [
    {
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
    }
  ],
  '4': [
    {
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
    }
  ]
};

export default function CategoryPage() {
  const { categoryId } = useParams();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  // Find the category
  const category = mockCategories.find(cat => cat.id === categoryId);
  
  // Get threads for this category
  const threads = mockThreads[categoryId as string] || [];

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Category not found</h1>
          <p className="text-gray-600 mt-2">The forum category you&apos;re looking for doesn&apos;t exist.</p>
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
        onClick={() => router.push('/forum')} 
        variant="ghost" 
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Forum
      </Button>
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{category.name}</h1>
        <p className="text-muted-foreground">{category.description}</p>
      </div>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search threads..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <div>
            <Label htmlFor="sort" className="text-sm sr-only">Sort By</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger id="sort" className="w-32">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Latest Activity</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Thread
          </Button>
        </div>
      </div>
      
      <div className="space-y-4">
        {threads.length > 0 ? (
          threads.map(thread => (
            <ForumThreadCard key={thread.id} thread={thread} />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No threads found in this category.</p>
            <Button className="mt-4">Create the first thread</Button>
          </div>
        )}
      </div>
    </div>
  );
}