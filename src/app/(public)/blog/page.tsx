'use client';

import { useState, useEffect, useMemo } from 'react';
import { BlogPost } from '@/types';
import PostCard from '@/components/blog/PostCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Tag } from 'lucide-react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for blog posts
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockPosts: BlogPost[] = [
        {
          id: '1',
          title: 'Summer Vacation Highlights',
          slug: 'summer-vacation-highlights',
          content: '...',
          excerpt: 'Check out the amazing moments from our family summer vacation! We visited several beautiful locations and created unforgettable memories.',
          authorId: 'user1',
          publishDate: '2023-07-15T10:00:00Z',
          lastUpdated: '2023-07-15T10:00:00Z',
          tags: ['vacation', 'summer', 'family'],
          isPublished: true,
          viewCount: 124,
        },
        {
          id: '2',
          title: 'New Family Recipes',
          slug: 'new-family-recipes',
          content: '...',
          excerpt: 'Grandma shared some of her secret recipes with us! These traditional dishes have been passed down through generations.',
          authorId: 'user2',
          publishDate: '2023-06-22T14:30:00Z',
          lastUpdated: '2023-06-22T14:30:00Z',
          tags: ['recipes', 'cooking', 'tradition'],
          isPublished: true,
          viewCount: 89,
        },
        {
          id: '3',
          title: 'Family Tree Updates',
          slug: 'family-tree-updates',
          content: '...',
          excerpt: 'We&apos;ve added several new members to our family tree! Discover the fascinating stories of our ancestors.',
          authorId: 'user3',
          publishDate: '2023-05-30T09:15:00Z',
          lastUpdated: '2023-05-30T09:15:00Z',
          tags: ['genealogy', 'history', 'updates'],
          isPublished: true,
          viewCount: 67,
        },
        {
          id: '4',
          title: 'Holiday Traditions Around the World',
          slug: 'holiday-traditions-around-the-world',
          content: '...',
          excerpt: 'Explore how different branches of our family celebrate holidays in their respective countries.',
          authorId: 'user4',
          publishDate: '2023-04-18T16:45:00Z',
          lastUpdated: '2023-04-18T16:45:00Z',
          tags: ['holidays', 'traditions', 'culture'],
          isPublished: true,
          viewCount: 142,
        },
        {
          id: '5',
          title: 'Remembering Grandpa',
          slug: 'remembering-grandpa',
          content: '...',
          excerpt: 'A heartfelt tribute to our beloved grandfather and the legacy he left behind.',
          authorId: 'user5',
          publishDate: '2023-03-10T11:30:00Z',
          lastUpdated: '2023-03-10T11:30:00Z',
          tags: ['memorial', 'family', 'legacy'],
          isPublished: true,
          viewCount: 203,
        },
        {
          id: '6',
          title: 'Kids Activities for Rainy Days',
          slug: 'kids-activities-for-rainy-days',
          content: '...',
          excerpt: 'Fun and educational activities to keep children entertained during rainy days at home.',
          authorId: 'user6',
          publishDate: '2023-02-28T13:20:00Z',
          lastUpdated: '2023-02-28T13:20:00Z',
          tags: ['kids', 'activities', 'parenting'],
          isPublished: true,
          viewCount: 76,
        },
      ];
      
      setPosts(mockPosts);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Get unique tags
  const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));

  // Filter posts based on search and tag using useMemo
  const filteredPosts = useMemo(() => {
    let result = posts;
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(post => 
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    if (selectedTag !== 'all') {
      result = result.filter(post => post.tags.includes(selectedTag));
    }
    
    return result;
  }, [posts, searchTerm, selectedTag]);

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Family Blog</h1>
        <p className="text-muted-foreground">
          Stories, memories, and updates from our family
        </p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Latest Posts</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex items-center gap-2 flex-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <Select value={selectedTag} onValueChange={setSelectedTag}>
              <SelectTrigger className="w-40">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  <SelectValue placeholder="All tags" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All tags</SelectItem>
                {allTags.map(tag => (
                  <SelectItem key={tag} value={tag}>
                    {tag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Posts Grid */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No posts found matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}