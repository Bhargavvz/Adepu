'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Recipe } from '@/types';
import RecipeDetail from '@/components/recipes/RecipeDetail';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

// Mock data - in a real app, this would come from an API
const mockRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Grandma\'s Traditional Biryani',
    description: 'A fragrant rice dish layered with spiced meat and aromatic herbs, passed down through generations.',
    ingredients: [
      '2 cups basmati rice',
      '500g lamb or chicken',
      '1 cup yogurt',
      '2 onions, sliced',
      '1/2 cup mint leaves',
      '1/4 cup coriander leaves',
      '4 green chilies, slit',
      '1 tbsp ginger-garlic paste',
      '2 tsp biryani masala',
      '1/2 tsp saffron soaked in milk',
      'Ghee and oil for cooking'
    ],
    instructions: [
      'Marinate the meat with yogurt, ginger-garlic paste, and half the biryani masala for 2 hours.',
      'Parboil the rice with whole spices until 80% cooked. Drain and set aside.',
      'Fry the onions until golden brown. Half for layering, half for the meat.',
      'Cook the marinated meat until tender and oil separates.',
      'Layer the cooked rice and meat in a heavy-bottomed pot.',
      'Sprinkle fried onions, mint, coriander, and saffron milk.',
      'Seal the pot with dough and cook on low heat for 30 minutes (dum cooking).',
      'Gently mix before serving.'
    ],
    prepTime: 30,
    cookTime: 60,
    servings: 6,
    region: 'Hyderabad',
    authorId: '1',
    createdDate: '2024-02-10',
    imageUrl: '/images/recipes/biryani.jpg',
    tags: ['Main Course', 'Traditional', 'Festive']
  },
  {
    id: '2',
    title: 'Family Secret Halwa',
    description: 'A rich and creamy dessert made with semolina, nuts, and aromatic cardamom.',
    ingredients: [
      '1 cup semolina (sooji)',
      '1/2 cup ghee',
      '1 cup sugar',
      '1/2 cup milk',
      '1/4 cup chopped nuts (almonds, pistachios, cashews)',
      '1/2 tsp cardamom powder',
      'Few strands saffron',
      '2 tbsp rose water'
    ],
    instructions: [
      'Heat ghee in a heavy-bottomed pan and roast semolina until golden.',
      'Add chopped nuts and cook until they turn golden.',
      'Dissolve sugar in milk and add to the pan.',
      'Cook on medium heat, stirring continuously to prevent lumps.',
      'Add cardamom powder, saffron, and rose water.',
      'Cook until the mixture thickens and leaves the sides of the pan.',
      'Transfer to a greased tray and let it cool before cutting.'
    ],
    prepTime: 15,
    cookTime: 25,
    servings: 8,
    region: 'North India',
    authorId: '2',
    createdDate: '2024-01-22',
    imageUrl: '/images/recipes/halwa.jpg',
    tags: ['Dessert', 'Sweet', 'Festive']
  },
  {
    id: '3',
    title: 'Ancestral Lentil Curry',
    description: 'A comforting dal recipe with a perfect blend of spices and herbs.',
    ingredients: [
      '1 cup mixed lentils (toor, moong, masoor)',
      '2 onions, chopped',
      '2 tomatoes, chopped',
      '1 tbsp ginger-garlic paste',
      '1 tsp turmeric powder',
      '1 tsp red chili powder',
      '1 tsp coriander powder',
      '1/2 tsp garam masala',
      '2 tbsp oil',
      'Fresh cilantro for garnish'
    ],
    instructions: [
      'Wash and soak lentils for 30 minutes. Pressure cook until soft (3-4 whistles).',
      'Heat oil in a pan and sauté onions until golden brown.',
      'Add ginger-garlic paste and cook for a minute.',
      'Add tomatoes and cook until mushy.',
      'Add all dry spices and cook for 2 minutes.',
      'Add cooked lentils along with cooking water.',
      'Simmer for 10-15 minutes. Adjust consistency as needed.',
      'Garnish with fresh cilantro and serve hot with rice or roti.'
    ],
    prepTime: 20,
    cookTime: 40,
    servings: 6,
    region: 'Punjab',
    authorId: '3',
    createdDate: '2024-03-05',
    imageUrl: '/images/recipes/dal.jpg',
    tags: ['Vegetarian', 'Curry', 'Comfort Food']
  }
];

export default function RecipeDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    // Simulate API call
    setTimeout(() => {
      const foundRecipe = mockRecipes.find(recipe => recipe.id === id);
      setRecipe(foundRecipe || null);
      setIsLoading(false);
    }, 500);
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">Recipe not found</h1>
          <p className="text-gray-600 mt-2">The recipe you&apos;re looking for doesn&apos;t exist.</p>
          <Button 
            onClick={() => router.push('/recipes')} 
            className="mt-4"
            variant="outline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Recipes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        onClick={() => router.push('/recipes')} 
        variant="ghost" 
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Recipes
      </Button>
      
      <RecipeDetail recipe={recipe} />
    </div>
  );
}