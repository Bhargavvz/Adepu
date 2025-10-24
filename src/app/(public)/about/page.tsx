'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function AboutPage() {
  // Mock data for family history timeline
  const timelineEvents = [
    {
      year: '1850',
      title: 'Family Origins',
      description: 'Our family lineage traces back to the small village of Adepu in Southern India, where our ancestors first established their roots.',
    },
    {
      year: '1905',
      title: 'Migration Era',
      description: 'The first wave of family members migrated to different parts of India in search of new opportunities and adventures.',
    },
    {
      year: '1952',
      title: 'Post-Independence',
      description: 'Following India\'s independence, several family branches settled in major cities like Mumbai, Delhi, and Bangalore.',
    },
    {
      year: '1980',
      title: 'Global Expansion',
      description: 'The next generation began spreading across the globe, establishing families in the United States, Canada, and Australia.',
    },
    {
      year: '2000',
      title: 'Digital Age',
      description: 'With the advent of the internet, family members began connecting digitally, leading to the creation of this heritage website.',
    },
  ];

  // Mock data for family values
  const values = [
    {
      title: 'Unity',
      description: 'We believe in the strength of family bonds and supporting one another through all of life\'s challenges.',
    },
    {
      title: 'Tradition',
      description: 'Preserving our cultural heritage and passing down time-honored customs to future generations.',
    },
    {
      title: 'Education',
      description: 'Valuing knowledge and encouraging continuous learning in all aspects of life.',
    },
    {
      title: 'Service',
      description: 'Contributing to our communities and helping those in need whenever possible.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-secondary py-20 md:py-32">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              Our Family Heritage
            </h1>
            <p className="mt-6 text-xl text-white/90">
              A journey through generations of tradition, values, and shared memories that define who we are.
            </p>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/30"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(/images/family-history.jpg)' }}
        ></div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold">A Legacy of Love and Tradition</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              For over seven generations, the Adepu family has been bound together by strong values, 
              rich traditions, and an unwavering commitment to one another. Our story is one of 
              resilience, growth, and the enduring power of family.
            </p>
          </div>
        </div>
      </section>

      {/* Family Values */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Core Values</h2>
            <p className="mt-2 text-muted-foreground">
              Principles that guide our family through generations
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-primary">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Family Timeline */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Our Family Timeline</h2>
            <p className="mt-2 text-muted-foreground">
              Key moments that shaped our family&apos;s journey
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 h-full w-0.5 bg-primary/20 -translate-x-1/2"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div 
                  key={index} 
                  className={`relative flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col items-center`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 top-8 h-4 w-4 rounded-full bg-primary -translate-x-1/2"></div>
                  
                  {/* Year */}
                  <div className="md:w-1/2 px-4 py-8">
                    <div className={`text-center md:text-${index % 2 === 0 ? 'right' : 'left'}`}>
                      <span className="inline-block rounded-full bg-primary px-4 py-2 text-white">
                        {event.year}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="md:w-1/2 px-4 py-8">
                    <Card>
                      <CardHeader>
                        <CardTitle>{event.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{event.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-white">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold">Become Part of Our Story</h2>
            <p className="mt-4 text-primary-foreground/90">
              Whether you&apos;re a long-time family member or new to our community, 
              there&apos;s always room for one more at our table.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row justify-center">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link href="/register">Join Our Family</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}