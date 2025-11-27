# 📱 Foodie App - Screen Descriptions & Visual Guide

## Screen Layouts

### 1. Home Screen (Main Feed)

```
┌─────────────────────────────────────┐
│  ← Back    Discover Recipes         │
├─────────────────────────────────────┤
│  8 recipes available                │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ [All][Breakfast][Lunch]...      │ │ ← Horizontal scroll
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ ┌────────────┐  ┌────────────┐     │
│ │   Image    │  │   Image    │     │ ← Recipe cards
│ │            │  │            │     │   in 2-column grid
│ │ Recipe 1   │  │ Recipe 2   │     │
│ │ ⏱ 20 mins  │  │ ⏱ 30 mins  │     │
│ │ 🔥 280 cal │  │ 🔥 450 cal │     │
│ └────────────┘  └────────────┘     │
│                                     │
│ ┌────────────┐  ┌────────────┐     │
│ │   Image    │  │   Image    │     │
│ │            │  │            │     │
│ │ Recipe 3   │  │ Recipe 4   │     │
│ │ ⏱ 15 mins  │  │ ⏱ 45 mins  │     │
│ │ 🔥 220 cal │  │ 🔥 380 cal │     │
│ └────────────┘  └────────────┘     │
│         ...more recipes...          │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│   🏠 Home    ❤️ Fav    🍽️ My Food  │ ← Bottom tabs
└─────────────────────────────────────┘
```

**Key Elements:**
- Large header with title
- Recipe count subtitle
- Horizontal scrolling category bar
- 2-column grid of recipe cards
- Each card shows: image, name, time, calories
- Heart icon on favorited recipes
- Bottom tab navigation

---

### 2. Recipe Detail Screen

```
┌─────────────────────────────────────┐
│  ← Back                          ❤️ │ ← Favorite button
├─────────────────────────────────────┤
│                                     │
│        [Recipe Image Full Width]    │
│                                     │
├─────────────────────────────────────┤
│  Classic Pancakes                   │ ← Recipe name
│                                     │
│  ⏱ 20 mins  👥 4 servings          │
│  🔥 280 cal  [Easy]                │ ← Info row
│                                     │
├─────────────────────────────────────┤
│  Ingredients                        │
│  • 2 cups all-purpose flour        │
│  • 2 tablespoons sugar             │
│  • 2 teaspoons baking powder       │
│  • 1 teaspoon salt                 │
│  • 2 eggs                          │
│  ...more ingredients...             │
│                                     │
├─────────────────────────────────────┤
│  Instructions                       │
│  ① Mix all dry ingredients         │
│  ② In another bowl, whisk eggs     │
│  ③ Pour wet into dry ingredients   │
│  ④ Heat griddle and grease it      │
│  ...more steps...                   │
│                                     │
└─────────────────────────────────────┘
```

**Key Elements:**
- Full-width hero image
- Floating favorite button
- Recipe title (large, bold)
- Info row with icons: time, servings, calories
- Difficulty badge (color-coded)
- Ingredients with bullet points
- Instructions with numbered steps
- Scrollable content

---

### 3. Favorites Screen

```
┌─────────────────────────────────────┐
│  My Favorites                       │
├─────────────────────────────────────┤
│  3 recipes saved                    │
├─────────────────────────────────────┤
│ ┌────────────┐  ┌────────────┐     │
│ │   Image    │  │   Image    │     │
│ │     ❤️     │  │     ❤️     │     │ ← Heart indicators
│ │ Favorite 1 │  │ Favorite 2 │     │
│ │ ⏱ 20 mins  │  │ ⏱ 30 mins  │     │
│ │ 🔥 280 cal │  │ 🔥 450 cal │     │
│ └────────────┘  └────────────┘     │
│                                     │
│ ┌────────────┐                      │
│ │   Image    │                      │
│ │     ❤️     │                      │
│ │ Favorite 3 │                      │
│ │ ⏱ 15 mins  │                      │
│ │ 🔥 220 cal │                      │
│ └────────────┘                      │
└─────────────────────────────────────┘

OR (Empty State):

┌─────────────────────────────────────┐
│  My Favorites                       │
├─────────────────────────────────────┤
│  0 recipes saved                    │
├─────────────────────────────────────┤
│                                     │
│            ❤️ (large icon)          │
│                                     │
│        No Favorites Yet             │
│                                     │
│   Start adding recipes to your      │
│   favorites by tapping the          │
│   heart icon                        │
│                                     │
└─────────────────────────────────────┘
```

**Key Elements:**
- Same layout as home screen
- Only shows favorited recipes
- Heart icons visible on cards
- Recipe count updates dynamically
- Empty state with helpful message

---

### 4. My Food Screen

```
┌─────────────────────────────────────┐
│  My Recipes                      [+]│ ← Add button
├─────────────────────────────────────┤
│  2 recipes created                  │
├─────────────────────────────────────┤
│ ┌────────────┐  ┌────────────┐     │
│ │   Image    │  │   Image    │     │
│ │            │  │            │     │
│ │ My Recipe1 │  │ My Recipe2 │     │
│ │ ⏱ 20 mins  │  │ ⏱ 30 mins  │     │
│ │ 🔥 280 cal │  │ 🔥 450 cal │     │
│ └────────────┘  └────────────┘     │
│ [✏️ Edit][🗑️ Del] [✏️ Edit][🗑️ Del]│ ← Action buttons
└─────────────────────────────────────┘

OR (Empty State):

┌─────────────────────────────────────┐
│  My Recipes                      [+]│
├─────────────────────────────────────┤
│  0 recipes created                  │
├─────────────────────────────────────┤
│                                     │
│         🍽️ (large icon)            │
│                                     │
│         No Recipes Yet              │
│                                     │
│  Start creating your own recipes    │
│  by tapping the + button            │
│                                     │
│     [Add New Recipe Button]         │
│                                     │
└─────────────────────────────────────┘
```

**Key Elements:**
- Header with add button (+)
- Recipe count
- Recipe cards (same as other screens)
- Edit button (green) per recipe
- Delete button (red) per recipe
- Empty state with call-to-action

---

### 5. Add/Edit Recipe Form

```
┌─────────────────────────────────────┐
│  ← Cancel      Add Recipe           │
├─────────────────────────────────────┤
│  Recipe Name *                      │
│  ┌───────────────────────────────┐  │
│  │ Enter recipe name             │  │
│  └───────────────────────────────┘  │
│                                     │
│  Image URL *                        │
│  ┌───────────────────────────────┐  │
│  │ https://example.com/image.jpg │  │
│  └───────────────────────────────┘  │
│  [Image Preview]                    │
│                                     │
│  Category                           │
│  [Breakfast][Lunch][Dinner]...      │
│                                     │
│  Ingredients * (one per line)       │
│  ┌───────────────────────────────┐  │
│  │ 2 cups flour                  │  │
│  │ 1 tsp salt                    │  │
│  │                               │  │
│  └───────────────────────────────┘  │
│                                     │
│  Instructions * (one per line)      │
│  ┌───────────────────────────────┐  │
│  │ Mix dry ingredients           │  │
│  │ Add wet ingredients           │  │
│  │                               │  │
│  └───────────────────────────────┘  │
│                                     │
│  Prep Time        Servings          │
│  ┌──────────┐    ┌──────────┐      │
│  │ 30 mins  │    │    4     │      │
│  └──────────┘    └──────────┘      │
│                                     │
│  Calories         Difficulty        │
│  ┌──────────┐    [Easy][Med][Hard] │
│  │   250    │                       │
│  └──────────┘                       │
│                                     │
│       ✓ [Save Recipe Button]        │
│                                     │
└─────────────────────────────────────┘
```

**Key Elements:**
- Form header with cancel option
- Required fields marked with *
- Text inputs for name, URL
- Image preview (updates live)
- Horizontal category selector
- Multi-line text areas
- Split fields (prep time/servings)
- Toggle buttons for difficulty
- Prominent save button
- Scrollable form

---

## Color Scheme

### Primary Colors
- **App Primary**: #FF6B6B (Coral Red)
- **Background**: #FFFFFF (White)
- **Text Primary**: #333333 (Dark Gray)
- **Text Secondary**: #666666 (Gray)

### Action Colors
- **Success (Edit)**: #4CAF50 (Green)
- **Warning**: #FF9800 (Orange)
- **Error (Delete)**: #F44336 (Red)

### UI Elements
- **Border**: #DDDDDD (Light Gray)
- **Card Shadow**: rgba(0,0,0,0.1)
- **Active Tab**: #FF6B6B
- **Inactive Tab**: #999999

### Difficulty Badges
- **Easy**: #4CAF50 (Green)
- **Medium**: #FF9800 (Orange)
- **Hard**: #F44336 (Red)

---

## Icon Usage

### Navigation Icons (Ionicons)
- **Home**: `home` / `home-outline`
- **Favorites**: `heart` / `heart-outline`
- **My Food**: `restaurant` / `restaurant-outline`

### Action Icons
- **Add**: `add`
- **Edit**: `pencil`
- **Delete**: `trash`
- **Save**: `checkmark`
- **Back**: `arrow-back`

### Info Icons
- **Time**: `time-outline`
- **Servings**: `people-outline`
- **Calories**: `flame-outline`

---

## Spacing & Sizing

### Card Dimensions
- Card width: (Screen width - 48px) / 2
- Card image height: 140px
- Card padding: 12px
- Card border radius: 12px

### Typography
- **Title**: 28px, bold
- **Subtitle**: 14px, regular
- **Section Header**: 20px, bold
- **Body**: 15px, regular
- **Caption**: 14px, regular
- **Small**: 12px, regular

### Spacing
- Screen padding: 16-20px
- Section margin: 20-24px
- Element spacing: 8-12px
- Card margin: 8px (left/right)

---

## Interaction States

### Buttons
- **Normal**: Default color
- **Pressed**: Slightly darker
- **Disabled**: 50% opacity

### Cards
- **Normal**: White with shadow
- **Pressed**: Slight scale (0.98)

### Tabs
- **Active**: Primary color (#FF6B6B)
- **Inactive**: Gray (#999999)

### Favorite Heart
- **Unfavorited**: Outline, white/gray
- **Favorited**: Filled, red (#FF6B6B)

---

## Animation Types

### Transitions
- **Screen transitions**: Slide from right (Stack)
- **Tab changes**: Fade/immediate
- **Modal appearance**: Slide up

### Interactions
- **Button press**: Scale down (0.95)
- **Pull to refresh**: Spinner animation
- **List scroll**: Momentum scroll

### Loading States
- **Pull to refresh**: Spinner at top
- **Image loading**: Gray placeholder
- **Empty states**: Fade in

---

## Responsive Behavior

### Small Screens (iPhone SE)
- Cards maintain 2-column layout
- Font sizes scale appropriately
- Images resize proportionally
- Forms scroll comfortably

### Large Screens (iPad)
- Same 2-column layout (consistent)
- Larger touch targets
- More comfortable spacing
- Better readability

### Landscape Mode
- 2-column layout maintained
- Horizontal scrolling for categories
- Form scrolls vertically

---

## Accessibility Features

- ✅ Sufficient color contrast
- ✅ Touch targets > 44px
- ✅ Readable font sizes
- ✅ Clear visual hierarchy
- ✅ Icon labels (for screen readers)
- ✅ Form field labels
- ✅ Error messages visible

---

## Platform Differences

### iOS
- System font: San Francisco
- Tab bar: Blur background
- Navigation: Native iOS style
- Keyboard: iOS style

### Android
- System font: Roboto
- Tab bar: Solid background
- Navigation: Material style
- Keyboard: Android style

Both platforms share same:
- Layout structure
- Colors
- Component sizes
- Functionality

---

**This visual guide helps understand the app's appearance and interactions!** 📱✨
