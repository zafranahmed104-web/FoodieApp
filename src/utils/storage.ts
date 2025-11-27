import AsyncStorage from '@react-native-async-storage/async-storage';
import { Recipe } from '../types';
import { MOCK_RECIPES } from '../data/recipes';

const RECIPES_KEY = '@recipes';
const USER_RECIPES_KEY = '@user_recipes';
const FAVORITES_KEY = '@favorites';

export const StorageService = {
  // Initialize storage with mock data
  async initializeStorage() {
    try {
      const existingRecipes = await AsyncStorage.getItem(RECIPES_KEY);
      if (!existingRecipes) {
        await AsyncStorage.setItem(RECIPES_KEY, JSON.stringify(MOCK_RECIPES));
      }
    } catch (error) {
      console.error('Error initializing storage:', error);
    }
  },

  // Get all recipes (mock + user recipes)
  async getAllRecipes(): Promise<Recipe[]> {
    try {
      const recipesJson = await AsyncStorage.getItem(RECIPES_KEY);
      const userRecipesJson = await AsyncStorage.getItem(USER_RECIPES_KEY);
      const favoritesJson = await AsyncStorage.getItem(FAVORITES_KEY);

      const recipes = recipesJson ? JSON.parse(recipesJson) : MOCK_RECIPES;
      const userRecipes = userRecipesJson ? JSON.parse(userRecipesJson) : [];
      const favorites: string[] = favoritesJson ? JSON.parse(favoritesJson) : [];

      // Merge recipes and update favorite status
      const allRecipes = [...recipes, ...userRecipes].map(recipe => ({
        ...recipe,
        isFavorite: favorites.includes(recipe.id),
      }));

      return allRecipes;
    } catch (error) {
      console.error('Error getting recipes:', error);
      return MOCK_RECIPES;
    }
  },

  // Get user's own recipes
  async getUserRecipes(): Promise<Recipe[]> {
    try {
      const userRecipesJson = await AsyncStorage.getItem(USER_RECIPES_KEY);
      const favoritesJson = await AsyncStorage.getItem(FAVORITES_KEY);
      
      const userRecipes = userRecipesJson ? JSON.parse(userRecipesJson) : [];
      const favorites: string[] = favoritesJson ? JSON.parse(favoritesJson) : [];

      return userRecipes.map((recipe: Recipe) => ({
        ...recipe,
        isFavorite: favorites.includes(recipe.id),
      }));
    } catch (error) {
      console.error('Error getting user recipes:', error);
      return [];
    }
  },

  // Get favorite recipes
  async getFavoriteRecipes(): Promise<Recipe[]> {
    try {
      const allRecipes = await this.getAllRecipes();
      return allRecipes.filter(recipe => recipe.isFavorite);
    } catch (error) {
      console.error('Error getting favorite recipes:', error);
      return [];
    }
  },

  // Add a new user recipe
  async addUserRecipe(recipe: Recipe): Promise<void> {
    try {
      const userRecipesJson = await AsyncStorage.getItem(USER_RECIPES_KEY);
      const userRecipes = userRecipesJson ? JSON.parse(userRecipesJson) : [];
      
      const newRecipe = {
        ...recipe,
        id: Date.now().toString(),
        isUserRecipe: true,
      };

      userRecipes.push(newRecipe);
      await AsyncStorage.setItem(USER_RECIPES_KEY, JSON.stringify(userRecipes));
    } catch (error) {
      console.error('Error adding recipe:', error);
      throw error;
    }
  },

  // Update a user recipe
  async updateUserRecipe(recipe: Recipe): Promise<void> {
    try {
      const userRecipesJson = await AsyncStorage.getItem(USER_RECIPES_KEY);
      const userRecipes = userRecipesJson ? JSON.parse(userRecipesJson) : [];
      
      const index = userRecipes.findIndex((r: Recipe) => r.id === recipe.id);
      if (index !== -1) {
        userRecipes[index] = recipe;
        await AsyncStorage.setItem(USER_RECIPES_KEY, JSON.stringify(userRecipes));
      }
    } catch (error) {
      console.error('Error updating recipe:', error);
      throw error;
    }
  },

  // Delete a user recipe
  async deleteUserRecipe(recipeId: string): Promise<void> {
    try {
      const userRecipesJson = await AsyncStorage.getItem(USER_RECIPES_KEY);
      const userRecipes = userRecipesJson ? JSON.parse(userRecipesJson) : [];
      
      const filteredRecipes = userRecipes.filter((r: Recipe) => r.id !== recipeId);
      await AsyncStorage.setItem(USER_RECIPES_KEY, JSON.stringify(filteredRecipes));

      // Also remove from favorites if present
      await this.toggleFavorite(recipeId, false);
    } catch (error) {
      console.error('Error deleting recipe:', error);
      throw error;
    }
  },

  // Toggle favorite status
  async toggleFavorite(recipeId: string, isFavorite: boolean): Promise<void> {
    try {
      const favoritesJson = await AsyncStorage.getItem(FAVORITES_KEY);
      let favorites: string[] = favoritesJson ? JSON.parse(favoritesJson) : [];

      if (isFavorite) {
        if (!favorites.includes(recipeId)) {
          favorites.push(recipeId);
        }
      } else {
        favorites = favorites.filter(id => id !== recipeId);
      }

      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    }
  },
};
