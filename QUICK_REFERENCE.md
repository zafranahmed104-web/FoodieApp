# Foodie App - Quick Reference

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# iOS setup
cd ios && pod install && cd ..

# Run iOS
npm run ios

# Run Android  
npm run android

# Start Metro
npm start
```

## 📁 Project Structure

```
FoodieApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CategoryFilter   # Category selection bar
│   │   └── RecipeCard       # Recipe preview card
│   ├── screens/             # Main app screens
│   │   ├── HomeScreen       # Main recipe feed
│   │   ├── RecipeDetail     # Recipe details
│   │   ├── FavoritesScreen  # Saved favorites
│   │   ├── MyFoodScreen     # User recipes
│   │   └── AddRecipeScreen  # Add/Edit form
│   ├── navigation/          # Navigation setup
│   ├── data/               # Mock data & categories
│   ├── types/              # TypeScript types
│   └── utils/              # Storage utilities
├── App.tsx                 # Root component
└── index.js               # Entry point
```

## 🎨 Key Features

### Main Feed (HomeScreen)
- Browse all recipes
- Filter by category
- Pull to refresh
- Grid layout (2 columns)

### Recipe Details
- Full recipe info
- Ingredients list
- Step-by-step instructions
- Favorite toggle

### Favorites
- View saved recipes
- Quick access
- Sync across app

### My Food
- Personal recipes
- Add new recipes
- Edit/delete recipes
- Action buttons

### Add Recipe
- Form validation
- Image preview
- Category selection
- Multi-line inputs

## 🔧 Core Technologies

- React Native 0.73
- TypeScript
- React Navigation 6
- AsyncStorage
- Vector Icons (Ionicons)

## 📝 Data Models

### Recipe Type
```typescript
{
  id: string
  name: string
  image: string
  category: string
  ingredients: string[]
  instructions: string[]
  prepTime: string
  servings: number
  calories: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  isFavorite: boolean
  isUserRecipe: boolean
}
```

## 🎯 Navigation Flow

```
MainTabs (Bottom Tabs)
├── Home (Stack)
├── Favorites (Stack)
└── MyFood (Stack)

RecipeDetail (Modal Stack)
AddRecipe (Modal Stack)
```

## 💾 Storage Keys

- `@recipes` - Mock recipes
- `@user_recipes` - User-created recipes
- `@favorites` - Favorite recipe IDs

## 🎨 Theme Colors

```javascript
Primary: #FF6B6B (Coral Red)
Background: #FFFFFF
Text Primary: #333333
Text Secondary: #666666
Border: #DDDDDD
Success: #4CAF50
Warning: #FF9800
Error: #F44336
```

## 🔍 Common Code Patterns

### Navigation
```typescript
navigation.navigate('RecipeDetail', { recipe });
navigation.goBack();
```

### Storage Operations
```typescript
await StorageService.getAllRecipes();
await StorageService.toggleFavorite(id, status);
await StorageService.addUserRecipe(recipe);
```

### useFocusEffect Hook
```typescript
useFocusEffect(
  useCallback(() => {
    loadData();
  }, [])
);
```

## 🐛 Common Issues

1. **Icons not showing**: Clean and rebuild
2. **Storage warnings**: Safe to ignore
3. **Image errors**: Check URL validity
4. **Build errors**: Clear cache with `--reset-cache`

## ⚡ Performance Tips

- Images load from cache after first view
- AsyncStorage operations are async
- FlatList handles large recipe lists efficiently
- Pull-to-refresh updates data

## 📱 Device Testing

### iOS Simulator
- Cmd+D: Dev menu
- Cmd+R: Reload
- Shake: Dev menu (physical)

### Android Emulator
- Cmd+M/Ctrl+M: Dev menu
- R+R: Reload
- Shake: Dev menu (physical)

## 🔐 Data Flow

```
User Action
    ↓
Component Event
    ↓
Storage Service
    ↓
AsyncStorage
    ↓
Update State
    ↓
Re-render UI
```

## 📊 Recipe Categories

- All (default filter)
- Breakfast
- Lunch
- Dinner
- Dessert
- Snacks
- Vegetarian
- Vegan

## 🎯 Key Components

### RecipeCard
Props: `recipe`, `onPress`
Shows: Image, name, time, calories

### CategoryFilter
Props: `categories`, `selectedCategory`, `onSelectCategory`
Horizontal scroll with active state

## 🚦 Status Indicators

- Red heart: Favorited
- Green button: Edit
- Red button: Delete
- Badges: Difficulty level

## 📦 External Dependencies

```json
{
  "react-navigation": "Navigation",
  "async-storage": "Persistence",
  "vector-icons": "Icons",
  "safe-area-context": "Safe areas",
  "screens": "Native screens"
}
```

## 🎓 Learning Resources

- React Native: reactnative.dev
- Navigation: reactnavigation.org
- AsyncStorage: react-native-async-storage
- Icons: oblador.github.io/react-native-vector-icons

## ✅ Testing Checklist

- [ ] All tabs accessible
- [ ] Category filtering works
- [ ] Recipe details display
- [ ] Favorites sync correctly
- [ ] Add recipe saves
- [ ] Edit recipe updates
- [ ] Delete recipe removes
- [ ] Pull to refresh works
- [ ] Images load properly
- [ ] Back navigation works

---

**Need more details? Check README.md and SETUP_GUIDE.md**
