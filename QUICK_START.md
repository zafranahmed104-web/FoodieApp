# 🚀 Foodie App - Quick Start Guide

## ⚡ Get Started in 3 Minutes!

### Step 1: Install Dependencies (2 minutes)

```bash
cd FoodieApp
npm install
```

Wait for installation to complete...

### Step 2: Start the App (30 seconds)

```bash
npm start
```

A QR code will appear in your terminal!

### Step 3: View on Your Phone (30 seconds)

**iOS:**
1. Open Camera app
2. Point at QR code
3. Tap notification to open in Expo Go

**Android:**
1. Open Expo Go app
2. Tap "Scan QR Code"
3. Point at QR code

---

## 📱 What You'll See

### 1. Main Screen
- 8 sample recipes ready to explore
- Categories: Italian, Mexican, Indian, Thai, Japanese, Greek, Dessert, Salad
- Tap any recipe to see details

### 2. Try These Actions
- ✅ Tap a recipe → See full details
- ✅ Tap ❤️ button → Add to favorites
- ✅ Tap "Favorites" category → See your favorites
- ✅ Tap "My Food" → Create your own recipes
- ✅ Tap "+ Add New Recipe" → Create a recipe

### 3. Create Your First Recipe
1. Tap "My Food" category
2. Tap "+ Add New Recipe"
3. Fill in:
   - Name: "My Special Pasta"
   - Image URL: `https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500`
   - Category: Italian
   - Prep Time: "20 mins"
   - Servings: 2
   - Calories: 400
   - Add ingredients and steps
4. Tap "Publish Recipe"
5. See it in "My Food"!

---

## 🎯 Quick Tips

### Sample Image URLs You Can Use:
```
Pizza:
https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500

Pasta:
https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500

Burger:
https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500

Salad:
https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500

Dessert:
https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500
```

---

## 📂 Project Structure (for developers)

```
FoodieApp/
├── App.js                    # Main entry point
├── src/
│   ├── context/
│   │   └── RecipeContext.js  # State management
│   └── screens/
│       ├── MainFeedScreen.js      # Home with all recipes
│       ├── RecipeDetailsScreen.js # Recipe details view
│       ├── MyFoodScreen.js        # Personal recipes
│       ├── AddRecipeScreen.js     # Create recipe
│       └── EditRecipeScreen.js    # Edit recipe
└── package.json
```

---

## 🛠️ Troubleshooting

**"Unable to find expo"**
```bash
npm install -g expo-cli
```

**Metro bundler issues**
```bash
npx expo start --clear
```

**Can't scan QR code?**
- Make sure your phone and computer are on same WiFi
- Or tap "Send link with email" in Expo developer tools

---

## 🎨 Customize Your App

### Change Main Color
Find `#FF6B6B` in all screen files and replace with your color!

### Add More Categories
Edit `RecipeContext.js`:
```javascript
const categories = ['All', 'Italian', 'YourCategory', ...];
```

### Add More Sample Recipes
Edit the `allRecipes` array in `RecipeContext.js`

---

## 📚 Full Documentation

- **FOODIE_README.md** - Complete app overview
- **INSTALLATION_GUIDE.md** - Detailed setup instructions
- **FEATURES_ARCHITECTURE.md** - Technical deep dive

---

## ✅ Features Checklist

- [x] View all recipes
- [x] Browse by category
- [x] View recipe details
- [x] Add to favorites
- [x] Create new recipes
- [x] Edit recipes
- [x] Delete recipes
- [x] Dynamic ingredient fields
- [x] Dynamic step fields
- [x] Form validation
- [x] Responsive design
- [x] Beautiful UI

---

## 🎉 You're All Set!

Your Foodie App is ready to use! Start exploring recipes or create your own.

**Need help?** Check the detailed guides:
- Installation issues → INSTALLATION_GUIDE.md
- Feature questions → FEATURES_ARCHITECTURE.md
- General info → FOODIE_README.md

**Happy Cooking! 👨‍🍳🍕🍝**

---

## 📞 Quick Commands Reference

```bash
# Start app
npm start

# Start on Android
npm run android

# Start on iOS
npm run ios

# Start on web
npm run web

# Clear cache
npx expo start --clear

# Install new package
npm install package-name
```

---

**Pro Tip:** Keep the terminal window open while using the app. It shows helpful logs and errors!
