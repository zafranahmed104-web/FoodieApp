export interface Recipe {
  id: string;
  name: string;
  image: string;
  category: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  servings: number;
  calories: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isFavorite: boolean;
  isUserRecipe: boolean;
}

export type RootStackParamList = {
  MainTabs: undefined;
  RecipeDetail: { recipe: Recipe };
  AddRecipe: { recipe?: Recipe };
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  MyFood: undefined;
};
