import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RecipeProvider } from './src/context/RecipeContext';
import MainFeedScreen from './src/screens/MainFeedScreen';
import RecipeDetailsScreen from './src/screens/RecipeDetailsScreen';
import MyFoodScreen from './src/screens/MyFoodScreen';
import AddRecipeScreen from './src/screens/AddRecipeScreen';
import EditRecipeScreen from './src/screens/EditRecipeScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <RecipeProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="MainFeed"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#FF6B6B',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="MainFeed" 
            component={MainFeedScreen}
            options={{ title: 'Foodie App' }}
          />
          <Stack.Screen 
            name="RecipeDetails" 
            component={RecipeDetailsScreen}
            options={{ title: 'Recipe Details' }}
          />
          <Stack.Screen 
            name="MyFood" 
            component={MyFoodScreen}
            options={{ title: 'My Food' }}
          />
          <Stack.Screen 
            name="AddRecipe" 
            component={AddRecipeScreen}
            options={{ title: 'Add New Recipe' }}
          />
          <Stack.Screen 
            name="EditRecipe" 
            component={EditRecipeScreen}
            options={{ title: 'Edit Recipe' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </RecipeProvider>
  );
}
