import React, { createContext, useState, useContext } from 'react';

const RecipeContext = createContext();

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};

export const RecipeProvider = ({ children }) => {
  // Sample recipes data
  const [allRecipes, setAllRecipes] = useState([
    {
      id: '1',
      name: 'Classic Margherita Pizza',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
      category: 'Italian',
      prepTime: '30 mins',
      servings: 4,
      calories: 250,
      difficulty: 'Medium',
      ingredients: [
        '2 cups all-purpose flour',
        '1 cup warm water',
        '2 tsp active dry yeast',
        '1 tsp sugar',
        '2 tbsp olive oil',
        '1 cup tomato sauce',
        '2 cups mozzarella cheese',
        'Fresh basil leaves',
        'Salt to taste'
      ],
      steps: [
        'Mix warm water, yeast, and sugar. Let it sit for 5 minutes.',
        'Add flour, salt, and olive oil. Knead until smooth.',
        'Let the dough rise for 1 hour.',
        'Roll out the dough into a circle.',
        'Spread tomato sauce and add cheese.',
        'Bake at 475°F for 12-15 minutes.',
        'Garnish with fresh basil and serve hot.'
      ],
      isUserRecipe: false
    },
    {
      id: '2',
      name: 'Chicken Tikka Masala',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500',
      category: 'Indian',
      prepTime: '45 mins',
      servings: 6,
      calories: 380,
      difficulty: 'Hard',
      ingredients: [
        '500g chicken breast',
        '1 cup yogurt',
        '2 tbsp tikka masala paste',
        '1 onion, chopped',
        '3 garlic cloves',
        '1 cup tomato puree',
        '1 cup cream',
        'Fresh cilantro',
        'Spices: cumin, coriander, garam masala'
      ],
      steps: [
        'Marinate chicken in yogurt and tikka paste for 2 hours.',
        'Grill or pan-fry chicken until cooked.',
        'Sauté onions and garlic until golden.',
        'Add tomato puree and spices.',
        'Add cream and cooked chicken.',
        'Simmer for 15 minutes.',
        'Garnish with cilantro and serve with rice or naan.'
      ],
      isUserRecipe: false
    },
    {
      id: '3',
      name: 'Beef Tacos',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500',
      category: 'Mexican',
      prepTime: '25 mins',
      servings: 4,
      calories: 320,
      difficulty: 'Easy',
      ingredients: [
        '500g ground beef',
        '1 packet taco seasoning',
        '8 taco shells',
        'Shredded lettuce',
        'Diced tomatoes',
        'Shredded cheese',
        'Sour cream',
        'Salsa',
        'Diced onions'
      ],
      steps: [
        'Brown ground beef in a skillet.',
        'Add taco seasoning and water as directed.',
        'Simmer for 5-7 minutes.',
        'Warm taco shells in oven.',
        'Fill shells with beef mixture.',
        'Top with lettuce, tomatoes, cheese.',
        'Add sour cream and salsa. Serve immediately.'
      ],
      isUserRecipe: false
    },
    {
      id: '4',
      name: 'Caesar Salad',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500',
      category: 'Salad',
      prepTime: '15 mins',
      servings: 2,
      calories: 180,
      difficulty: 'Easy',
      ingredients: [
        '1 head romaine lettuce',
        '1/2 cup Caesar dressing',
        '1/2 cup parmesan cheese',
        '1 cup croutons',
        '2 chicken breasts (optional)',
        'Black pepper',
        'Lemon juice'
      ],
      steps: [
        'Wash and chop romaine lettuce.',
        'If using chicken, grill and slice.',
        'Toss lettuce with Caesar dressing.',
        'Add parmesan cheese and croutons.',
        'Top with grilled chicken if desired.',
        'Season with black pepper.',
        'Serve immediately with lemon wedges.'
      ],
      isUserRecipe: false
    },
    {
      id: '5',
      name: 'Chocolate Chip Cookies',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500',
      category: 'Dessert',
      prepTime: '20 mins',
      servings: 24,
      calories: 150,
      difficulty: 'Easy',
      ingredients: [
        '2 1/4 cups all-purpose flour',
        '1 cup butter, softened',
        '3/4 cup granulated sugar',
        '3/4 cup brown sugar',
        '2 eggs',
        '2 tsp vanilla extract',
        '1 tsp baking soda',
        '2 cups chocolate chips',
        '1 tsp salt'
      ],
      steps: [
        'Preheat oven to 375°F.',
        'Cream together butter and both sugars.',
        'Beat in eggs and vanilla.',
        'Mix flour, baking soda, and salt separately.',
        'Gradually blend dry ingredients into butter mixture.',
        'Stir in chocolate chips.',
        'Drop rounded tablespoons onto baking sheets.',
        'Bake for 9-11 minutes until golden brown.'
      ],
      isUserRecipe: false
    },
    {
      id: '6',
      name: 'Thai Green Curry',
      image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=500',
      category: 'Thai',
      prepTime: '35 mins',
      servings: 4,
      calories: 420,
      difficulty: 'Medium',
      ingredients: [
        '400ml coconut milk',
        '3 tbsp green curry paste',
        '500g chicken or tofu',
        '1 bell pepper',
        '1 cup bamboo shoots',
        '2 tbsp fish sauce',
        '1 tbsp palm sugar',
        'Thai basil leaves',
        'Lime juice'
      ],
      steps: [
        'Heat coconut milk and curry paste in a wok.',
        'Add chicken or tofu, cook until done.',
        'Add vegetables and bamboo shoots.',
        'Season with fish sauce and sugar.',
        'Simmer for 10 minutes.',
        'Add Thai basil and lime juice.',
        'Serve hot with jasmine rice.'
      ],
      isUserRecipe: false
    },
    {
      id: '7',
      name: 'Greek Moussaka',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500',
      category: 'Greek',
      prepTime: '90 mins',
      servings: 8,
      calories: 450,
      difficulty: 'Hard',
      ingredients: [
        '2 large eggplants',
        '500g ground lamb',
        '1 onion, chopped',
        '2 garlic cloves',
        '400g tomatoes',
        '2 cups béchamel sauce',
        'Cinnamon and nutmeg',
        'Olive oil',
        'Parmesan cheese'
      ],
      steps: [
        'Slice eggplants and brush with olive oil.',
        'Grill eggplant slices until soft.',
        'Brown lamb with onions and garlic.',
        'Add tomatoes and spices, simmer 20 minutes.',
        'Layer eggplant and meat in baking dish.',
        'Top with béchamel sauce and cheese.',
        'Bake at 350°F for 45 minutes until golden.'
      ],
      isUserRecipe: false
    },
    {
      id: '8',
      name: 'Sushi Rolls',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500',
      category: 'Japanese',
      prepTime: '45 mins',
      servings: 4,
      calories: 280,
      difficulty: 'Hard',
      ingredients: [
        '2 cups sushi rice',
        '4 nori sheets',
        '200g fresh salmon',
        '1 cucumber',
        '1 avocado',
        'Rice vinegar',
        'Soy sauce',
        'Wasabi',
        'Pickled ginger'
      ],
      steps: [
        'Cook sushi rice and season with rice vinegar.',
        'Place nori on bamboo mat.',
        'Spread rice evenly on nori.',
        'Add salmon, cucumber, and avocado.',
        'Roll tightly using the mat.',
        'Slice into 8 pieces.',
        'Serve with soy sauce, wasabi, and ginger.'
      ],
      isUserRecipe: false
    }
  ]);

  const [myRecipes, setMyRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const categories = ['All', 'Italian', 'Mexican', 'Indian', 'Thai', 'Japanese', 'Greek', 'Dessert', 'Salad', 'Favorites', 'My Food'];

  const addRecipe = (recipe) => {
    const newRecipe = {
      ...recipe,
      id: Date.now().toString(),
      isUserRecipe: true
    };
    setMyRecipes([newRecipe, ...myRecipes]);
    setAllRecipes([newRecipe, ...allRecipes]);
    return newRecipe;
  };

  const updateRecipe = (id, updatedRecipe) => {
    setMyRecipes(myRecipes.map(recipe => 
      recipe.id === id ? { ...updatedRecipe, id, isUserRecipe: true } : recipe
    ));
    setAllRecipes(allRecipes.map(recipe => 
      recipe.id === id ? { ...updatedRecipe, id, isUserRecipe: true } : recipe
    ));
  };

  const deleteRecipe = (id) => {
    setMyRecipes(myRecipes.filter(recipe => recipe.id !== id));
    setAllRecipes(allRecipes.filter(recipe => recipe.id !== id));
    setFavorites(favorites.filter(favId => favId !== id));
  };

  const toggleFavorite = (recipeId) => {
    if (favorites.includes(recipeId)) {
      setFavorites(favorites.filter(id => id !== recipeId));
    } else {
      setFavorites([...favorites, recipeId]);
    }
  };

  const isFavorite = (recipeId) => {
    return favorites.includes(recipeId);
  };

  const getFavoriteRecipes = () => {
    return allRecipes.filter(recipe => favorites.includes(recipe.id));
  };

  const getRecipesByCategory = (category) => {
    if (category === 'All') return allRecipes;
    if (category === 'Favorites') return getFavoriteRecipes();
    if (category === 'My Food') return myRecipes;
    return allRecipes.filter(recipe => recipe.category === category);
  };

  return (
    <RecipeContext.Provider
      value={{
        allRecipes,
        myRecipes,
        favorites,
        categories,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        toggleFavorite,
        isFavorite,
        getFavoriteRecipes,
        getRecipesByCategory,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
};
