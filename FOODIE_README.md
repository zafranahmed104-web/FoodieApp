# 🍽️ Foodie App - React Native Recipe Application

A comprehensive recipe management application built with React Native and JavaScript, allowing users to discover, create, and manage their favorite recipes.

## 📱 Features

### Main Feed
- Scrollable main page showcasing recipes from all users
- Horizontal category scroll bar with multiple cuisine types
- Grid layout displaying recipe images and names
- Quick access to recipe details

### Recipe Details
- Full recipe information including:
  - High-quality dish image
  - Complete ingredients list
  - Step-by-step cooking instructions
  - Preparation time
  - Number of servings
  - Calorie information
  - Difficulty level
- Toggle favorite button to save/remove recipes from favorites
- Responsive layout for all screen sizes

### Favorites Section
- Accessible via category bar
- Quick access to saved favorite recipes
- Easy browsing of preferred dishes
- Organized recipe collection

### My Food (Personal Recipe Collection)
- View all your personal recipes
- Add new recipes with "Add New Recipe" button
- Edit existing recipes
- Delete recipes with confirmation
- Upload dish images
- Input recipe details (name, ingredients, steps, etc.)
- Publish recipes to your collection

## 🏗️ Project Structure

```
FoodieApp/
├── App.js                          # Main app entry with navigation
├── src/
│   ├── context/
│   │   └── RecipeContext.js        # Global state management
│   └── screens/
│       ├── MainFeedScreen.js       # Home screen with recipe grid
│       ├── RecipeDetailsScreen.js  # Recipe detail view
│       ├── MyFoodScreen.js         # Personal recipes management
│       ├── AddRecipeScreen.js      # Add new recipe form
│       └── EditRecipeScreen.js     # Edit existing recipe form
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (or Expo Go app on physical device)

### Installation

1. **Clone or create the project directory:**
```bash
mkdir FoodieApp
cd FoodieApp
```

2. **Install dependencies:**
```bash
npm install
```

3. **Install required packages:**
```bash
npm install @react-navigation/native @react-navigation/stack
npm install react-native-gesture-handler react-native-reanimated react-native-screens react-native-safe-area-context @react-native-community/masked-view
```

4. **For Expo managed workflow:**
```bash
npx expo install react-native-gesture-handler react-native-reanimated react-native-screens react-native-safe-area-context
```

### Running the App

**Start the development server:**
```bash
npm start
# or
expo start
```

**Run on specific platform:**
```bash
npm run android  # For Android
npm run ios      # For iOS
npm run web      # For Web
```

**Using Expo Go:**
1. Install Expo Go on your mobile device
2. Scan the QR code displayed in terminal
3. App will load on your device

## 📋 Dependencies

```json
{
  "react": "18.2.0",
  "react-native": "0.72.6",
  "expo": "~49.0.15",
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/stack": "^6.3.20",
  "react-native-gesture-handler": "~2.12.0",
  "react-native-reanimated": "~3.3.0",
  "react-native-screens": "~3.22.0",
  "react-native-safe-area-context": "4.6.3"
}
```

## 🎨 App Screens Overview

### 1. Main Feed Screen
- Displays all recipes in a 2-column grid
- Category filter bar at top
- Categories include: All, Italian, Mexican, Indian, Thai, Japanese, Greek, Dessert, Salad, Favorites, My Food
- Each recipe card shows image, name, prep time, and calories

### 2. Recipe Details Screen
- Full-screen recipe view
- Favorite toggle button (heart icon)
- Recipe statistics (prep time, servings, calories, difficulty)
- Scrollable ingredients list with bullet points
- Numbered step-by-step instructions
- Category badge

### 3. My Food Screen
- Personal recipe collection
- "Add New Recipe" button prominently displayed
- Recipe cards with Edit and Delete actions
- Empty state with helpful message

### 4. Add Recipe Screen
- Comprehensive form with fields:
  - Recipe name
  - Image URL
  - Category selection
  - Prep time, servings, calories
  - Difficulty level selector
  - Dynamic ingredients list (add/remove)
  - Dynamic cooking steps (add/remove)
- Form validation
- "Publish Recipe" button

### 5. Edit Recipe Screen
- Pre-filled form with existing recipe data
- Same functionality as Add Recipe screen
- "Update Recipe" button
- Changes reflect immediately in app

## 🎯 Key Features Implementation

### Context API State Management
- Centralized recipe data management
- Global state accessible across all screens
- Functions for CRUD operations (Create, Read, Update, Delete)

### Navigation
- Stack navigation for seamless screen transitions
- Proper parameter passing between screens
- Back navigation support

### UI/UX Features
- Responsive design for various screen sizes
- Touch feedback on interactive elements
- Empty states for better user experience
- Confirmation dialogs for destructive actions
- Smooth scrolling and animations

### Data Structure
Each recipe contains:
- Unique ID
- Name
- Image URL
- Category
- Preparation time
- Number of servings
- Calories
- Difficulty level
- Ingredients array
- Cooking steps array
- User recipe flag

## 🔧 Customization

### Adding More Categories
Edit `RecipeContext.js`:
```javascript
const categories = ['All', 'Italian', 'Mexican', 'YourNewCategory', ...];
```

### Changing Color Theme
Update color values in screen StyleSheets:
```javascript
// Primary color
backgroundColor: '#FF6B6B'  // Change to your preferred color
```

### Adding Sample Recipes
Add more recipes to the `allRecipes` state in `RecipeContext.js`.

## 📱 Platform Support
- ✅ iOS
- ✅ Android
- ✅ Web (with limited functionality)

## 🐛 Troubleshooting

### Common Issues

**1. Metro bundler issues:**
```bash
npx react-native start --reset-cache
```

**2. Navigation not working:**
Ensure react-native-gesture-handler is imported at the top of your index.js or App.js:
```javascript
import 'react-native-gesture-handler';
```

**3. Images not loading:**
- Check image URLs are valid and accessible
- Ensure network permissions are enabled

## 🚀 Future Enhancements
- Recipe search functionality
- Social sharing capabilities
- Recipe ratings and reviews
- Ingredient shopping list
- Cooking timer integration
- Recipe categories management
- User authentication
- Cloud data synchronization
- Recipe import from web
- Nutrition information calculator

## 📄 License
This project is open source and available for educational purposes.

## 👨‍💻 Developer
Khushhali Team - Lead Android Developer

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

---

**Happy Cooking! 🍳👨‍🍳**
