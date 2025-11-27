# 🍽️ Foodie App - Features & Architecture

## 📋 Table of Contents
1. [Feature Overview](#feature-overview)
2. [Architecture](#architecture)
3. [Screen Details](#screen-details)
4. [State Management](#state-management)
5. [Navigation Flow](#navigation-flow)
6. [Code Examples](#code-examples)

---

## Feature Overview

### ✨ Core Features

#### 1. Main Feed
**Purpose:** Display all recipes from community
**Features:**
- Grid layout (2 columns)
- Horizontal category scrollbar
- Recipe cards with images
- Quick stats (prep time, calories)
- Smooth scrolling
- Category filtering

#### 2. Recipe Details
**Purpose:** Show complete recipe information
**Features:**
- Full-screen image
- Favorite toggle (heart icon)
- Recipe statistics dashboard
- Ingredients with bullet points
- Numbered cooking steps
- Category badge
- Responsive layout

#### 3. Favorites
**Purpose:** Quick access to saved recipes
**Features:**
- Accessible from category bar
- Same grid layout as main feed
- Empty state handling
- Persistent favorites

#### 4. My Food
**Purpose:** Personal recipe management
**Features:**
- User's recipe collection
- Add new recipe button
- Edit recipe functionality
- Delete with confirmation
- Empty state with guidance

#### 5. Add/Edit Recipe
**Purpose:** Recipe creation and modification
**Features:**
- Comprehensive form
- Image URL input
- Category selection
- Dynamic ingredient fields
- Dynamic step fields
- Form validation
- Success confirmation

---

## Architecture

### Component Hierarchy

```
App (NavigationContainer)
├── RecipeProvider (Context)
│   ├── MainFeedScreen
│   │   └── RecipeCard[]
│   ├── RecipeDetailsScreen
│   │   ├── Stats Dashboard
│   │   ├── Ingredients List
│   │   └── Steps List
│   ├── MyFoodScreen
│   │   └── UserRecipeCard[]
│   ├── AddRecipeScreen
│   │   └── RecipeForm
│   └── EditRecipeScreen
│       └── RecipeForm
```

### Tech Stack

**Core:**
- React Native 0.72.6
- React 18.2.0
- JavaScript (ES6+)

**Navigation:**
- @react-navigation/native
- @react-navigation/stack

**State Management:**
- React Context API
- React Hooks (useState, useContext)

**UI Components:**
- React Native Core Components
- Custom styled components

---

## Screen Details

### 1. MainFeedScreen

**File:** `src/screens/MainFeedScreen.js`

**Key Components:**
- Category horizontal scroll (FlatList)
- Recipe grid (FlatList with 2 columns)
- Recipe cards with images

**State:**
- selectedCategory: Current filter
- filteredRecipes: Filtered recipe list

**Navigation:**
- → RecipeDetails (on recipe tap)
- → MyFood (on "My Food" category tap)

**Code Structure:**
```javascript
MainFeedScreen
  ├── Category FlatList (horizontal)
  ├── Recipe FlatList (2 columns)
  └── Empty State Component
```

---

### 2. RecipeDetailsScreen

**File:** `src/screens/RecipeDetailsScreen.js`

**Key Sections:**
1. **Header:** Recipe image with favorite button
2. **Title:** Recipe name and category badge
3. **Stats:** 4-column stats (time, servings, calories, difficulty)
4. **Ingredients:** Bullet-point list
5. **Instructions:** Numbered steps

**Features:**
- Favorite toggle with visual feedback
- Smooth scrolling
- Responsive stats layout
- Icon integration

---

### 3. MyFoodScreen

**File:** `src/screens/MyFoodScreen.js`

**Layout:**
- Header with "Add New Recipe" button
- Recipe grid (2 columns)
- Action buttons (Edit/Delete) on each card

**Functionality:**
- Create new recipes
- Edit existing recipes
- Delete with confirmation dialog
- Navigation to detail view

**Empty State:**
- Chef emoji
- Encouraging message
- Clear call-to-action

---

### 4. AddRecipeScreen

**File:** `src/screens/AddRecipeScreen.js`

**Form Fields:**
1. Recipe Name (TextInput)
2. Image URL (TextInput)
3. Category (Button Group)
4. Prep Time (TextInput)
5. Servings (Numeric Input)
6. Calories (Numeric Input)
7. Difficulty (3-option selector)
8. Ingredients (Dynamic list)
9. Steps (Dynamic list)

**Dynamic Lists:**
- Add/Remove ingredient fields
- Add/Remove step fields
- Maintains at least one field

**Validation:**
- All required fields checked
- At least one ingredient
- At least one step
- Success/Error alerts

---

### 5. EditRecipeScreen

**File:** `src/screens/EditRecipeScreen.js`

**Same as AddRecipeScreen but:**
- Pre-populated with existing data
- "Update" instead of "Publish"
- Receives recipe as parameter
- Updates existing recipe

---

## State Management

### RecipeContext

**File:** `src/context/RecipeContext.js`

**State Variables:**
```javascript
- allRecipes: Array of all recipes
- myRecipes: Array of user's recipes
- favorites: Array of favorite recipe IDs
- categories: Array of category names
```

**Functions:**
```javascript
- addRecipe(recipe): Add new recipe
- updateRecipe(id, recipe): Update existing recipe
- deleteRecipe(id): Delete recipe
- toggleFavorite(recipeId): Add/remove from favorites
- isFavorite(recipeId): Check if recipe is favorite
- getFavoriteRecipes(): Get all favorite recipes
- getRecipesByCategory(category): Filter by category
```

**Recipe Data Structure:**
```javascript
{
  id: string,
  name: string,
  image: string (URL),
  category: string,
  prepTime: string,
  servings: number,
  calories: number,
  difficulty: 'Easy' | 'Medium' | 'Hard',
  ingredients: string[],
  steps: string[],
  isUserRecipe: boolean
}
```

---

## Navigation Flow

```
Main Feed
├─→ Recipe Details
│   └─→ (Can toggle favorite)
├─→ My Food (via category button)
│   ├─→ Add Recipe
│   │   └─→ Success → Back to My Food
│   ├─→ Edit Recipe
│   │   └─→ Success → Back to My Food
│   └─→ Recipe Details
└─→ Filter by Categories
```

---

## Code Examples

### Adding a Recipe

```javascript
const handleAddRecipe = () => {
  const newRecipe = {
    name: 'Spaghetti Carbonara',
    image: 'https://example.com/image.jpg',
    category: 'Italian',
    prepTime: '30 mins',
    servings: 4,
    calories: 450,
    difficulty: 'Medium',
    ingredients: [
      '400g spaghetti',
      '200g pancetta',
      '4 eggs',
      '100g parmesan'
    ],
    steps: [
      'Boil pasta',
      'Fry pancetta',
      'Mix eggs and cheese',
      'Combine all'
    ]
  };
  
  addRecipe(newRecipe);
};
```

### Toggling Favorites

```javascript
const handleFavorite = () => {
  toggleFavorite(recipe.id);
  // UI automatically updates via context
};
```

### Filtering by Category

```javascript
const handleCategoryPress = (category) => {
  if (category === 'Favorites') {
    setFilteredRecipes(getFavoriteRecipes());
  } else if (category === 'All') {
    setFilteredRecipes(allRecipes);
  } else {
    setFilteredRecipes(
      allRecipes.filter(r => r.category === category)
    );
  }
};
```

---

## Styling Approach

### Color Palette

```javascript
Primary: #FF6B6B (Coral Red)
Background: #f8f9fa (Light Gray)
Text Primary: #212529 (Dark Gray)
Text Secondary: #6c757d (Medium Gray)
Border: #dee2e6 (Light Border)
Success: #51cf66 (Green)
Info: #339af0 (Blue)
```

### Design Principles

1. **Consistency:** Uniform spacing (8px grid)
2. **Hierarchy:** Clear visual hierarchy
3. **Feedback:** Touch feedback on all interactive elements
4. **Accessibility:** Proper contrast ratios
5. **Responsive:** Works on all screen sizes

---

## Performance Optimization

### Implemented:

1. **FlatList** for efficient list rendering
2. **Key extractors** for proper item identification
3. **Memoization** where applicable
4. **Image optimization** with proper sizing
5. **Minimal re-renders** via Context optimization

### Future Optimizations:

1. Image caching
2. Lazy loading
3. Pagination for large datasets
4. Virtual scrolling
5. Code splitting

---

## User Experience Features

### Feedback Mechanisms:
- Loading states
- Success alerts
- Error messages
- Confirmation dialogs
- Touch feedback
- Empty states

### Intuitive Navigation:
- Clear back buttons
- Logical flow
- Breadcrumb awareness
- Consistent placement

### Visual Hierarchy:
- Card-based design
- Clear sections
- Proper spacing
- Icon usage

---

## Testing Strategy

### Manual Testing:
1. ✅ All navigation paths
2. ✅ CRUD operations
3. ✅ Form validation
4. ✅ Category filtering
5. ✅ Favorite toggling
6. ✅ Empty states
7. ✅ Error handling

### Edge Cases:
- Empty recipe list
- No favorites
- No user recipes
- Invalid form data
- Network issues (images)

---

## Future Enhancements

### Phase 1 (MVP+):
- Recipe search
- Sort options
- Recipe ratings

### Phase 2:
- User authentication
- Social features
- Recipe sharing
- Comments

### Phase 3:
- Cloud sync
- Offline mode
- Shopping lists
- Meal planning

### Phase 4:
- AI recipe suggestions
- Nutrition calculator
- Video tutorials
- Voice commands

---

## Development Best Practices

### Code Organization:
- ✅ Modular components
- ✅ Reusable functions
- ✅ Clear naming
- ✅ Proper imports
- ✅ Commented code

### State Management:
- ✅ Centralized state
- ✅ Immutable updates
- ✅ Efficient context usage
- ✅ Proper hooks usage

### Styling:
- ✅ StyleSheet API
- ✅ Consistent spacing
- ✅ Reusable styles
- ✅ Responsive design

---

## Common Patterns Used

### 1. Dynamic Lists:
```javascript
const [items, setItems] = useState(['']);

const addItem = () => setItems([...items, '']);
const removeItem = (index) => 
  setItems(items.filter((_, i) => i !== index));
const updateItem = (text, index) => {
  const newItems = [...items];
  newItems[index] = text;
  setItems(newItems);
};
```

### 2. Category Filtering:
```javascript
const filteredData = useMemo(() => {
  if (category === 'All') return allData;
  return allData.filter(item => item.category === category);
}, [category, allData]);
```

### 3. Confirmation Dialog:
```javascript
Alert.alert(
  'Confirm',
  'Are you sure?',
  [
    { text: 'Cancel', style: 'cancel' },
    { text: 'OK', onPress: handleAction }
  ]
);
```

---

## Conclusion

The Foodie App is a comprehensive recipe management application that demonstrates:
- Modern React Native development
- Clean code architecture
- Intuitive user experience
- Scalable structure
- Best practices implementation

Perfect for learning React Native and building upon for more advanced features!

---

**Built with ❤️ for food lovers and developers**
