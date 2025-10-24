import apiClient from './client';
import { Recipe } from '@/types';

export interface CreateRecipeData {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  region: string;
  imageUrl?: string;
  tags: string[];
}

export interface UpdateRecipeData extends Partial<CreateRecipeData> {
  // This interface extends Partial<CreateRecipeData> to make all properties optional
  // No additional properties needed
  id?: string; // Add id property for updates
}

class RecipeService {
  async getRecipes(page: number = 1, limit: number = 10): Promise<{ recipes: Recipe[]; totalCount: number }> {
    const response = await apiClient.getRecipes(page, limit);
    return {
      recipes: response.data.data.data,
      totalCount: response.data.data.totalCount
    };
  }

  async getRecipeById(id: string): Promise<Recipe> {
    const response = await apiClient.getRecipeById(id);
    return response.data.data;
  }

  async createRecipe(data: CreateRecipeData): Promise<Recipe> {
    const response = await apiClient.createRecipe(data);
    return response.data.data;
  }

  async updateRecipe(id: string, data: UpdateRecipeData): Promise<Recipe> {
    const response = await apiClient.updateRecipe(id, data);
    return response.data.data;
  }

  async deleteRecipe(id: string): Promise<void> {
    await apiClient.deleteRecipe(id);
  }

  async searchRecipes(): Promise<Recipe[]> {
    // This would be a separate API endpoint in a real implementation
    // For now, we'll return mock data
    return [];
  }
}

const recipeService = new RecipeService();
export default recipeService;