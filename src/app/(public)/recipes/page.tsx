'use client';

import { useState, useMemo } from 'react';
import { Recipe } from '@/types';
import RecipeCard from '@/components/recipes/RecipeCard';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter } from 'lucide-react';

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

export default function RecipesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filteredRecipes = useMemo(() => {
    let result = [...mockRecipes];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(recipe => 
        recipe.title.toLowerCase().includes(term) || 
        recipe.description.toLowerCase().includes(term) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    // Apply region filter
    if (regionFilter !== 'all') {
      result = result.filter(recipe => recipe.region === regionFilter);
    }
    
    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
      } else if (sortBy === 'oldest') {
        return new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime();
      } else if (sortBy === 'cookTime') {
        const timeA = a.prepTime + a.cookTime;
        const timeB = b.prepTime + b.cookTime;
        return timeA - timeB;
      }
      return 0;
    });
    
    return result;
  }, [searchTerm, regionFilter, sortBy]);

  // Get unique regions for filter dropdown
  const regions = useMemo(() => {
    const uniqueRegions = [...new Set(mockRecipes.map(recipe => recipe.region))];
    return uniqueRegions;
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Family Recipes</h1>
        <p className="text-muted-foreground">
          Discover and share traditional recipes passed down through generations
        </p>
      </div>
      
      {/* Search and Filters */}
      <div className="mb-8 bg-muted/50 p-6 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search recipes..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="region" className="text-sm font-medium mb-2 block">Region</Label>
            <Select value={regionFilter} onValueChange={setRegionFilter}>
              <SelectTrigger id="region">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="sort" className="text-sm font-medium mb-2 block">Sort By</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger id="sort">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="cookTime">Cook Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      {/* Recipe Grid */}
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Filter className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">No recipes found</h3>
          <p className="mt-2 text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
}