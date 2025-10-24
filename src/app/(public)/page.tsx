'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNotification } from '@/hooks/useNotification';
import SEOHead from '@/components/shared/SEOHead';
import { generateDefaultMeta } from '@/lib/utils/seo';
import Image from 'next/image';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const { addNotification } = useNotification();
  
  const metaData = generateDefaultMeta();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      addNotification({
        type: 'error',
        message: 'Please enter your email address',
      });
      return;
    }
    
    // Simulate newsletter signup
    addNotification({
      type: 'success',
      message: 'Thank you for subscribing to our newsletter!',
    });
    setEmail('');
  };

  // Mock data for featured stories
  const featuredStories = [
    {
      id: '1',
      title: 'Our Family Origins',
      excerpt: 'Discover the fascinating history of how our family came to be.',
      image: '/images/story1.jpg',
    },
    {
      id: '2',
      title: 'Generational Traditions',
      excerpt: 'Explore the customs and traditions passed down through generations.',
      image: '/images/story2.jpg',
    },
    {
      id: '3',
      title: 'Family Reunions',
      excerpt: 'Memories from our annual gatherings that bring us together.',
      image: '/images/story3.jpg',
    },
  ];

  // Mock data for stats
  const stats = [
    { label: 'Family Members', value: 128 },
    { label: 'Photos', value: 2450 },
    { label: 'Events', value: 64 },
    { label: 'Recipes', value: 87 },
  ];

  // Format number with commas
  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Mock data for latest blog posts
  const latestPosts = [
    {
      id: '1',
      title: 'Summer Family Reunion 2023',
      excerpt: 'Highlights from our wonderful summer gathering...',
      date: '2023-07-15',
    },
    {
      id: '2',
      title: 'Traditional Recipes Collection',
      excerpt: 'Our newest additions to the family recipe book...',
      date: '2023-06-22',
    },
    {
      id: '3',
      title: 'Family Tree Updates',
      excerpt: 'New additions to our genealogical records...',
      date: '2023-05-30',
    },
  ];

  // Mock data for upcoming events
  const upcomingEvents = [
    {
      id: '1',
      title: 'Annual Family Picnic',
      date: '2023-08-20',
      location: 'Central Park',
    },
    {
      id: '2',
      title: 'Holiday Gathering',
      date: '2023-12-25',
      location: 'Grandma\'s House',
    },
  ];

  return (
    <>
      <SEOHead 
        title={metaData.title}
        description={metaData.description}
        keywords={metaData.keywords}
        image={metaData.openGraph?.images?.[0]?.url}
      />
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-primary to-secondary py-20 md:py-32">
          <div className="container relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-bold text-white md:text-6xl">
                Adepu Family Heritage
              </h1>
              <p className="mt-6 text-xl text-white/90">
                Preserving our legacy, connecting generations, and celebrating our shared history.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Link href="/about">Learn Our Story</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Link href="/register">Join Our Family</Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/30"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: 'url(/images/family-hero.jpg)' }}
          ></div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-muted/50">
          <div className="container">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <CardTitle className="text-3xl font-bold text-primary">
                      {formatNumber(stat.value)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Stories */}
        <section className="py-16">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Featured Stories</h2>
              <p className="mt-2 text-muted-foreground">
                Discover the fascinating tales of our family history
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-3">
              {featuredStories.map((story) => (
                <Card key={story.id} className="overflow-hidden">
                  <div className="h-48 bg-muted">
                    {story.image ? (
                      <Image 
                        src={story.image} 
                        alt={story.title} 
                        className="h-full w-full object-cover"
                        width={400}
                        height={200}
                      />
                    ) : (
                      <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500">No image</span>
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle>{story.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{story.excerpt}</p>
                    <Button asChild variant="link" className="mt-4 p-0">
                      <Link href={`/stories/${story.id}`}>Read more</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Blog Posts */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Latest from the Blog</h2>
              <p className="mt-2 text-muted-foreground">
                Stay updated with family news and events
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
              {latestPosts.map((post) => (
                <Card key={post.id}>
                  <CardHeader>
                    <CardTitle>{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {new Date(post.date).toLocaleDateString()}
                      </span>
                      <Button asChild variant="link" className="p-0">
                        <Link href={`/blog/${post.id}`}>Read more</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Button asChild variant="outline">
                <Link href="/blog">View All Posts</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-16">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Upcoming Events</h2>
              <p className="mt-2 text-muted-foreground">
                Join us for these special occasions
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              {upcomingEvents.map((event) => (
                <Card key={event.id}>
                  <CardHeader>
                    <CardTitle>{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="flex items-center">
                        <span className="font-medium">Date:</span>
                        <span className="ml-2 text-muted-foreground">
                          {new Date(event.date).toLocaleDateString()}
                        </span>
                      </p>
                      <p className="flex items-center">
                        <span className="font-medium">Location:</span>
                        <span className="ml-2 text-muted-foreground">{event.location}</span>
                      </p>
                    </div>
                    <Button asChild className="mt-4 w-full">
                      <Link href={`/events/${event.id}`}>View Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-primary text-white">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold">Stay Connected</h2>
              <p className="mt-2 text-primary-foreground/90">
                Subscribe to our newsletter for family updates and event announcements
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow bg-white text-foreground"
                />
                <Button type="submit" className="bg-white text-primary hover:bg-white/90">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}