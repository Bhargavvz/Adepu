'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Event, BlogPost } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  Image, 
  Calendar, 
  MessageSquare, 
  Bell, 
  Gift, 
  TrendingUp,
  User,
  CheckCircle
} from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils/formatters';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for dashboard
  useEffect(() => {
    // Simulate API calls
    setTimeout(() => {
      const mockEvents: Event[] = [
        {
          id: '1',
          title: 'Family Reunion 2023',
          description: 'Annual family gathering at the lake house',
          startDate: '2023-08-15T10:00:00Z',
          endDate: '2023-08-15T18:00:00Z',
          location: 'Lake House, Michigan',
          hostId: 'user1',
          isPrivate: false,
          maxAttendees: 50,
        },
        {
          id: '2',
          title: 'Grandma\'s Birthday Party',
          description: 'Celebrating Grandma\'s 85th birthday',
          startDate: '2023-09-22T14:00:00Z',
          endDate: '2023-09-22T20:00:00Z',
          location: 'Grandma\'s House',
          hostId: 'user2',
          isPrivate: true,
        },
        {
          id: '3',
          title: 'Thanksgiving Dinner',
          description: 'Traditional Thanksgiving feast',
          startDate: '2023-11-23T12:00:00Z',
          endDate: '2023-11-23T16:00:00Z',
          location: 'Family Home',
          hostId: 'user3',
          isPrivate: false,
        },
      ];
      
      const mockPosts: BlogPost[] = [
        {
          id: '1',
          title: 'Summer Vacation Highlights',
          slug: 'summer-vacation-highlights',
          content: '...',
          excerpt: 'Check out the amazing moments from our family summer vacation!',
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
          excerpt: 'Grandma shared some of her secret recipes with us!',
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
          excerpt: 'We\'ve added several new members to our family tree!',
          authorId: 'user3',
          publishDate: '2023-05-30T09:15:00Z',
          lastUpdated: '2023-05-30T09:15:00Z',
          tags: ['genealogy', 'history', 'updates'],
          isPublished: true,
          viewCount: 67,
        },
      ];
      
      setUpcomingEvents(mockEvents);
      setRecentPosts(mockPosts);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Mock data for quick stats
  const quickStats = [
    { label: 'Family Members', value: 128, icon: Users, color: 'bg-blue-500' },
    { label: 'Photos', value: 2450, icon: Image, color: 'bg-green-500' },
    { label: 'Events', value: 64, icon: Calendar, color: 'bg-purple-500' },
    { label: 'Forum Posts', value: 312, icon: MessageSquare, color: 'bg-orange-500' },
  ];

  // Mock data for recent activity
  const recentActivity = [
    { id: '1', user: 'John Doe', action: 'added a new photo', time: '2 hours ago' },
    { id: '2', user: 'Jane Smith', action: 'commented on your post', time: '5 hours ago' },
    { id: '3', user: 'Mike Johnson', action: 'joined the family', time: '1 day ago' },
    { id: '4', user: 'Sarah Williams', action: 'created a new recipe', time: '2 days ago' },
  ];

  // Mock data for upcoming birthdays
  const upcomingBirthdays = [
    { id: '1', name: 'Grandma Adepu', date: '2023-08-10', days: 5 },
    { id: '2', name: 'Uncle Robert', date: '2023-08-22', days: 17 },
    { id: '3', name: 'Cousin Emily', date: '2023-09-05', days: 31 },
  ];

  // Mock profile completion
  const profileCompletion = 75;

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Welcome back, {user?.firstName}!</h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s happening in your family network today
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {quickStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Completion */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile Completion
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Complete your profile</span>
                  <span className="text-sm font-medium">{profileCompletion}%</span>
                </div>
                <Progress value={profileCompletion} className="w-full" />
                <Button variant="outline" asChild>
                  <Link href="/profile">Complete Profile</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.slice(0, 3).map(event => (
                  <div key={event.id} className="flex items-start gap-4 p-3 rounded-lg border hover:bg-muted/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.startDate).toLocaleDateString()} • {event.location}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/events/${event.id}`}>View</Link>
                    </Button>
                  </div>
                ))}
                <Button variant="ghost" className="w-full" asChild>
                  <Link href="/events">View All Events</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Blog Posts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Recent Blog Posts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPosts.slice(0, 3).map(post => (
                  <div key={post.id} className="flex items-start gap-4 p-3 rounded-lg border hover:bg-muted/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{post.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {post.excerpt}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatRelativeDate(post.publishDate)}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/blog/${post.slug}`}>Read</Link>
                    </Button>
                  </div>
                ))}
                <Button variant="ghost" className="w-full" asChild>
                  <Link href="/blog">View All Posts</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/images/avatar.jpg" />
                      <AvatarFallback>
                        {activity.user.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Birthdays */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5" />
                Upcoming Birthdays
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingBirthdays.map(birthday => (
                  <div key={birthday.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">{birthday.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(birthday.date).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="secondary">{birthday.days} days</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Quick Links
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" asChild>
                  <Link href="/family-tree">
                    <Users className="h-4 w-4 mr-2" />
                    Family Tree
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/gallery">
                    {/* eslint-disable-next-line jsx-a11y/alt-text */}
                    <Image className="h-4 w-4 mr-2" />
                    Gallery
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/forum">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Forum
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/upload">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Upload
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}