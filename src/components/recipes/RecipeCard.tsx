'use client';

import { Recipe } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Users, Tag } from 'lucide-react';
import { truncateText } from '@/lib/utils/formatters';
import Link from 'next/link';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
      {recipe.imageUrl && (
        <div className="h-48 relative">
          <img 
            src={recipe.imageUrl} 
            alt={recipe.title} 
            className="h-full w-full object-cover"
          />
        </div>
      )}
      
      <CardHeader>
        <CardTitle className="line-clamp-2">{recipe.title}</CardTitle>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-3">
          {truncateText(recipe.description, 100)}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          {recipe.tags.map(tag => (
            <span 
              key={tag} 
              className="inline-flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded"
            >
              <Tag className="h-3 w-3" />
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{recipe.prepTime + recipe.cookTime} mins</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{recipe.servings} servings</span>
          </div>
        </div>
        
        <Button variant="outline" asChild>
          <Link href={`/recipes/${recipe.id}`}>View Recipe</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default RecipeCard;