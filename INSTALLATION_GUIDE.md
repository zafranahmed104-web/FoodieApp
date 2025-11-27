# 🍽️ Foodie App - Complete Setup Guide

## Step-by-Step Installation Instructions

### Step 1: Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (version 14 or higher) - Download from https://nodejs.org/
- ✅ npm (comes with Node.js) or yarn
- ✅ Code editor (VS Code recommended)
- ✅ Expo CLI installed globally

### Step 2: Install Expo CLI

```bash
npm install -g expo-cli
```

Verify installation:
```bash
expo --version
```

### Step 3: Create Project Structure

The project structure is already created with the following files:
```
FoodieApp/
├── App.js
├── package.json
└── src/
    ├── context/
    │   └── RecipeContext.js
    └── screens/
        ├── MainFeedScreen.js
        ├── RecipeDetailsScreen.js
        ├── MyFoodScreen.js
        ├── AddRecipeScreen.js
        └── EditRecipeScreen.js
```

### Step 4: Install Dependencies

Navigate to your project directory and run:

```bash
# Install all dependencies
npm install

# Or if you prefer yarn
yarn install
```

**Required packages that will be installed:**
- react-navigation/native - For navigation between screens
- react-navigation/stack - For stack-based navigation
- react-native-gesture-handler - For gesture controls
- react-native-reanimated - For smooth animations
- react-native-screens - For native screen optimization
- react-native-safe-area-context - For safe area handling
- @react-native-community/masked-view - For masked views

### Step 5: Configure React Native Gesture Handler

Add this import at the **very top** of your `App.js` (before any other imports):

```javascript
import 'react-native-gesture-handler';
```

### Step 6: Update package.json

Ensure your `package.json` includes:

```json
{
  "name": "FoodieApp",
  "version": "1.0.0",
  "main": "node_modules/expo/AppEntry.js",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  "dependencies": {
    "react": "18.2.0",
    "react-native": "0.72.6",
    "expo": "~49.0.15",
    "expo-status-bar": "~1.6.0",
    "@react-navigation/native": "^6.1.9",
    "@react-navigation/stack": "^6.3.20",
    "react-native-gesture-handler": "~2.12.0",
    "react-native-reanimated": "~3.3.0",
    "react-native-screens": "~3.22.0",
    "react-native-safe-area-context": "4.6.3",
    "@react-native-community/masked-view": "^0.1.11"
  },
  "devDependencies": {
    "@babel/core": "^7.20.0"
  },
  "private": true
}
```

### Step 7: Run the Application

**Option A: Using Expo Go (Easiest for beginners)**

1. Install Expo Go app on your mobile device:
   - iOS: Download from App Store
   - Android: Download from Google Play Store

2. Start the development server:
```bash
npm start
# or
expo start
```

3. Scan the QR code:
   - iOS: Use Camera app to scan QR code
   - Android: Use Expo Go app to scan QR code

4. Wait for the app to load on your device

**Option B: Using iOS Simulator (Mac only)**

```bash
npm run ios
```

**Option C: Using Android Emulator**

1. Install Android Studio
2. Set up Android Virtual Device (AVD)
3. Start the emulator
4. Run:
```bash
npm run android
```

**Option D: Web Browser**

```bash
npm run web
```

### Step 8: Verify App is Running

You should see:
1. ✅ Main Feed screen with sample recipes
2. ✅ Horizontal category scroll bar at top
3. ✅ Recipe cards in a 2-column grid
4. ✅ Ability to tap on recipes to view details

## 🔧 Troubleshooting Common Issues

### Issue 1: "Unable to resolve module"

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npx expo start --clear
```

### Issue 2: "Invariant Violation: Navigation container"

**Solution:**
Ensure `react-native-gesture-handler` is imported at the top of App.js:
```javascript
import 'react-native-gesture-handler';
```

### Issue 3: Metro bundler issues

**Solution:**
```bash
# Reset Metro bundler cache
npx expo start --clear
# or
npx react-native start --reset-cache
```

### Issue 4: Images not displaying

**Solution:**
- Ensure you have internet connection (images are loaded from URLs)
- Check if URLs are valid and accessible
- Try using different image URLs

### Issue 5: App crashes on Android

**Solution:**
```bash
# Clean Android build
cd android
./gradlew clean
cd ..
npm run android
```

### Issue 6: "expo: command not found"

**Solution:**
```bash
# Install Expo CLI globally
npm install -g expo-cli

# Or use npx
npx expo start
```

## 📱 Testing the App Features

### Test Main Feed:
1. ✅ Scroll through recipes
2. ✅ Tap on category buttons
3. ✅ Filter recipes by category
4. ✅ Tap "Favorites" to see favorites
5. ✅ Tap "My Food" to navigate to personal recipes

### Test Recipe Details:
1. ✅ Tap any recipe card
2. ✅ View full recipe information
3. ✅ Toggle favorite button (heart icon)
4. ✅ Scroll through ingredients and steps

### Test My Food Section:
1. ✅ Tap "My Food" from category bar or navigate via button
2. ✅ View empty state message
3. ✅ Tap "Add New Recipe" button

### Test Add Recipe:
1. ✅ Fill in recipe name
2. ✅ Add image URL (try: https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500)
3. ✅ Select category
4. ✅ Add prep time, servings, calories
5. ✅ Add multiple ingredients
6. ✅ Add cooking steps
7. ✅ Tap "Publish Recipe"
8. ✅ Verify recipe appears in My Food

### Test Edit/Delete:
1. ✅ Tap Edit button on your recipe
2. ✅ Modify recipe details
3. ✅ Tap "Update Recipe"
4. ✅ Tap Delete button
5. ✅ Confirm deletion

## 🚀 Performance Optimization Tips

1. **Image Optimization:**
   - Use optimized image URLs
   - Consider image caching for production

2. **List Performance:**
   - FlatList is already implemented for optimal performance
   - Consider adding pagination for large datasets

3. **State Management:**
   - Context API is used for efficient state management
   - Consider Redux for larger applications

## 🎨 Customization Guide

### Change Primary Color:
Find and replace `#FF6B6B` with your preferred color in all screen files.

### Add More Sample Recipes:
Edit `RecipeContext.js` and add more objects to the `allRecipes` array.

### Modify Categories:
Edit the `categories` array in `RecipeContext.js`:
```javascript
const categories = ['All', 'Italian', 'Your Category', ...];
```

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Documentation](https://reactnavigation.org/docs/getting-started)
- [React Context API](https://react.dev/reference/react/useContext)

## 🎯 Next Steps

After successfully running the app:

1. **Explore the code structure** - Understand how navigation works
2. **Add more features** - Implement search, filters, etc.
3. **Customize the UI** - Change colors, fonts, layouts
4. **Add persistence** - Integrate AsyncStorage or database
5. **Deploy** - Build for iOS/Android app stores

## 💡 Development Tips

1. **Use React DevTools** for debugging
2. **Enable Fast Refresh** for quick iteration
3. **Test on multiple devices** for responsiveness
4. **Use console.log** for debugging
5. **Keep components modular** for maintainability

## ✅ Pre-Launch Checklist

- [ ] All screens render correctly
- [ ] Navigation works smoothly
- [ ] Add/Edit/Delete functionality works
- [ ] Favorites toggle works
- [ ] Form validation works
- [ ] Images load properly
- [ ] App works on both iOS and Android
- [ ] No console errors
- [ ] Smooth scrolling performance
- [ ] Proper error handling

## 🆘 Getting Help

If you encounter issues:
1. Check this troubleshooting guide
2. Read error messages carefully
3. Search Stack Overflow
4. Check React Native/Expo GitHub issues
5. Ask in React Native communities

---

**Congratulations! 🎉 Your Foodie App is ready to use!**

Happy cooking and happy coding! 👨‍🍳💻
