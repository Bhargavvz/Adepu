import { BlogPost, Recipe, Event, FamilyTreeNode } from '@/types';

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

export const generatePersonSchema = (person: FamilyTreeNode) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: `${person.firstName} ${person.lastName}`,
    familyName: person.lastName,
    givenName: person.firstName,
    birthDate: person.birthDate,
    deathDate: person.deathDate,
    description: person.bio,
    image: person.photoUrl,
  };
};

export const generateArticleSchema = (article: BlogPost) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishDate,
    dateModified: article.lastUpdated,
    author: {
      '@type': 'Person',
      name: 'Family Heritage Team', // In a real app, you might want to include the actual author name
    },
    publisher: {
      '@type': 'Organization',
      name: 'Adepu Family Heritage',
      logo: {
        '@type': 'ImageObject',
        url: 'https://adepu.co.in/images/logo.png',
      },
    },
    image: article.featuredImage,
    articleBody: article.content,
    keywords: article.tags?.join(', '),
  };
};

export const generateRecipeSchema = (recipe: Recipe) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    image: recipe.imageUrl,
    author: {
      '@type': 'Person',
      name: 'Family Heritage Team',
    },
    datePublished: recipe.createdDate,
    prepTime: `PT${recipe.prepTime}M`,
    cookTime: `PT${recipe.cookTime}M`,
    totalTime: `PT${recipe.prepTime + recipe.cookTime}M`,
    keywords: recipe.tags?.join(', '),
    recipeYield: `${recipe.servings} servings`,
    recipeCategory: 'Family Recipe',
    recipeCuisine: recipe.region,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.instructions.map((step: string, index: number) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text: step,
    })),
  };
};

export const generateEventSchema = (event: Event) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.location,
    },
    organizer: {
      '@type': 'Organization',
      name: 'Adepu Family Heritage',
    },
    image: event.imageUrl,
  };
};

export const generateBreadcrumbSchema = (breadcrumbs: Array<{ name: string; url: string }>) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
};