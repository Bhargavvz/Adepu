import { BlogPost, Recipe, Event } from '@/types';

export interface MetaData {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export const generateMetaTags = (meta: MetaData) => {
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords?.join(', '),
    author: meta.author,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: meta.url,
      type: meta.type || 'website',
      images: meta.image ? [
        {
          url: meta.image,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ] : undefined,
      publishedTime: meta.publishedTime,
      modifiedTime: meta.modifiedTime,
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: meta.image ? [meta.image] : undefined,
    },
  };
};

export const generateBlogPostMeta = (post: BlogPost) => {
  return generateMetaTags({
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    image: post.featuredImage,
    url: `/blog/${post.slug}`,
    type: 'article',
    author: 'Family Heritage Team', // In a real app, you might want to include the actual author name
    publishedTime: post.publishDate,
    modifiedTime: post.lastUpdated,
  });
};

export const generateRecipeMeta = (recipe: Recipe) => {
  return generateMetaTags({
    title: recipe.title,
    description: recipe.description,
    keywords: [...recipe.tags, 'recipe', 'cooking', 'family recipe'],
    image: recipe.imageUrl,
    url: `/recipes/${recipe.id}`,
    type: 'article',
    author: 'Family Heritage Team',
  });
};

export const generateEventMeta = (event: Event) => {
  return generateMetaTags({
    title: event.title,
    description: event.description,
    keywords: ['event', 'family gathering', 'celebration'],
    image: event.imageUrl,
    url: `/events/${event.id}`,
    type: 'event',
  });
};

export const generateDefaultMeta = () => {
  return generateMetaTags({
    title: 'Adepu Family Heritage',
    description: 'Preserving and sharing our family history, stories, and traditions for future generations.',
    keywords: ['family', 'heritage', 'genealogy', 'history', 'traditions'],
    image: '/images/family-heritage-og.jpg',
    url: 'https://adepu.co.in',
    type: 'website',
    author: 'Adepu Family',
  });
};

export const generateOrganizationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Adepu Family Heritage',
    url: 'https://adepu.co.in',
    logo: 'https://adepu.co.in/images/logo.png',
    sameAs: [
      // Social media links if available
    ],
    description: 'Preserving and sharing our family history, stories, and traditions for future generations.',
  };
};