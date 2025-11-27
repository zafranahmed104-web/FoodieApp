# Foodie App - Recipe Management Application

A fully functional React Native recipe application that allows users to discover, save, and create their own recipes.

## Features

### 1. Main Feed (Home Screen)
- Browse all available recipes with beautiful card layouts
- Horizontal scrollable category filter bar
- Filter recipes by categories: All, Breakfast, Lunch, Dinner, Dessert, Snacks, Vegetarian, Vegan
- Pull-to-refresh functionality
- Grid layout with 2 columns
- Recipe preview showing image, name, prep time, and calories

### 2. Recipe Details
- Full recipe information display
- High-quality recipe image
- Preparation time, servings, calories, and difficulty level
- Complete list of ingredients with bullet points
- Step-by-step cooking instructions with numbered steps
- Toggle favorite button to save/unsave recipes
- Easy navigation back to main feed

### 3. Favorites Section
- View all your favorited recipes
- Quick access to saved recipes
- Pull-to-refresh to update favorites
- Empty state with helpful message
- Heart icon indicators on favorited recipes

### 4. My Food (Personal Recipes)
- View all recipes you've created
- Add new recipes with the floating action button
- Edit existing recipes
- Delete recipes with confirmation
- Pull-to-refresh functionality
- Empty state with call-to-action button

### 5. Add/Edit Recipe
- Create new recipes or edit existing ones
- Upload recipe image via URL
- Enter recipe name and details
- Select category from available options
- Add ingredients (one per line)
- Add step-by-step instructions
- Set preparation time, servings, calories
- Choose difficulty level (Easy, Medium, Hard)
- Image preview before saving
- Form validation for required fields

## Technology Stack

- **React Native**: Cross-platform mobile framework
- **TypeScript**: Type-safe development
- **React Navigation**: Navigation library with Stack and Tab navigators
- **AsyncStorage**: Local data persistence
- **React Native Vector Icons**: Icon library (Ionicons)

## Project Structure

```
FoodieApp/
├── src/
│   ├── components/
│   │   ├── CategoryFilter.tsx    # Category selection component
│   │   └── RecipeCard.tsx        # Recipe card component
│   ├── data/
│   │   └── recipes.ts            # Mock recipe data
│   ├── navigation/
│   │   └── AppNavigator.tsx      # Navigation configuration
│   ├── screens/
│   │   ├── AddRecipeScreen.tsx   # Add/Edit recipe screen
│   │   ├── FavoritesScreen.tsx   # Favorites list screen
│   │   ├── HomeScreen.tsx        # Main feed screen
│   │   ├── MyFoodScreen.tsx      # User recipes screen
│   │   └── RecipeDetailScreen.tsx # Recipe details screen
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   └── utils/
│       └── storage.ts            # AsyncStorage service
├── App.tsx                        # Main app component
├── index.js                       # App entry point
├── package.json                   # Dependencies
└── README.md                      # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- React Native development environment set up
- iOS: Xcode and CocoaPods (Mac only)
- Android: Android Studio and Android SDK

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd FoodieApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **iOS Setup (Mac only)**
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Run the application**

   For iOS:
   ```bash
   npm run ios
   # or
   npx react-native run-ios
   ```

   For Android:
   ```bash
   npm run android
   # or
   npx react-native run-android
   ```

## How to Use

### Browsing Recipes
1. Open the app to see the main feed with all recipes
2. Scroll through the category bar at the top to filter by category
3. Tap any recipe card to view full details

### Favoriting Recipes
1. Open a recipe's detail page
2. Tap the heart icon in the top right
3. View all favorites in the "Favorites" tab

### Creating Your Own Recipe
1. Navigate to the "My Food" tab
2. Tap the "+" button in the header
3. Fill in all required fields (marked with *)
4. Add ingredients (one per line)
5. Add instructions (one step per line)
6. Tap "Save Recipe"

### Editing/Deleting Recipes
1. Go to "My Food" tab
2. Each recipe card has Edit (green) and Delete (red) buttons
3. Edit: Opens the recipe in edit mode
4. Delete: Asks for confirmation before deleting

## Data Persistence

The app uses AsyncStorage for local data persistence:
- **Recipes**: Mock recipes are initialized on first launch
- **User Recipes**: Stored separately and merged with mock recipes
- **Favorites**: Recipe IDs are stored and synced across all views

## Key Features Explained

### Category Filtering
- Implemented with horizontal ScrollView
- Filters recipes client-side for instant results
- Active category highlighted with red background

### Recipe Cards
- Responsive grid layout (2 columns)
- Image loading from URL
- Shows favorite status
- Displays key information at a glance

### Form Validation
- Required fields marked with asterisk (*)
- Validation messages for empty required fields
- Real-time image preview
- Multi-line text inputs for ingredients and instructions

### Navigation
- Bottom tab navigation for main sections
- Stack navigation for detail views
- Proper back button behavior
- Screen titles and headers

## Customization

### Adding More Categories
Edit `src/data/recipes.ts`:
```typescript
export const CATEGORIES = [
  'All',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Dessert',
  'YourNewCategory', // Add here
];
```

### Changing Theme Colors
The primary color is `#FF6B6B` (coral red). To change:
- Search for `#FF6B6B` in all files
- Replace with your desired color

### Adding More Mock Recipes
Edit `src/data/recipes.ts` and add to the `MOCK_RECIPES` array.

## Known Limitations

1. **Image Upload**: Currently uses URL input. To add camera/gallery support, implement `react-native-image-picker` fully
2. **Search**: No search functionality yet (can be added to HomeScreen)
3. **Sorting**: Recipes are not sortable (can add sort options)
4. **Sharing**: No recipe sharing functionality
5. **Offline Images**: Images require internet connection

## Future Enhancements

- [ ] Search functionality
- [ ] Sort options (newest, name, difficulty)
- [ ] Recipe rating system
- [ ] Share recipes with friends
- [ ] Print recipe feature
- [ ] Shopping list from ingredients
- [ ] Timer for cooking steps
- [ ] Nutrition information
- [ ] Recipe comments/notes
- [ ] Dark mode support

## Troubleshooting

### Common Issues

**Issue: AsyncStorage warnings**
- Solution: Already configured correctly, warnings can be ignored

**Issue: Images not loading**
- Solution: Check internet connection and valid image URLs

**Issue: Navigation errors**
- Solution: Ensure all navigation dependencies are installed

**Issue: Build errors**
- Solution: Run `npm install` again and clear caches:
  ```bash
  npm start -- --reset-cache
  ```

## Contributing

Feel free to contribute to this project by:
1. Forking the repository
2. Creating a feature branch
3. Making your changes
4. Submitting a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions:
- Check the troubleshooting section
- Review React Native documentation
- Check React Navigation documentation

---

**Built with ❤️ using React Native**
