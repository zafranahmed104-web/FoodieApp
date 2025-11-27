# Foodie App - Complete Setup Guide

## Quick Start

This guide will help you set up and run the Foodie App on your local machine.

## Prerequisites Checklist

Before you begin, ensure you have:

- [ ] Node.js (v14 or higher) installed
- [ ] npm or yarn package manager
- [ ] Git (optional, for version control)
- [ ] Text editor (VS Code recommended)

### For iOS Development (Mac only):
- [ ] macOS operating system
- [ ] Xcode (latest version from App Store)
- [ ] Xcode Command Line Tools
- [ ] CocoaPods (`sudo gem install cocoapods`)

### For Android Development:
- [ ] Android Studio
- [ ] Android SDK (API Level 29 or higher)
- [ ] Android Virtual Device (AVD) or physical device
- [ ] Environment variables configured (ANDROID_HOME)

## Step-by-Step Installation

### 1. Verify Node.js Installation

```bash
node --version
# Should show v14.0.0 or higher

npm --version
# Should show 6.0.0 or higher
```

### 2. Navigate to Project Directory

```bash
cd /path/to/FoodieApp
```

### 3. Install Node Dependencies

```bash
npm install
```

This will install all required packages:
- react & react-native
- @react-navigation packages
- react-native-vector-icons
- @react-native-async-storage/async-storage
- And all other dependencies

**Troubleshooting**: If you encounter permission errors:
```bash
sudo npm install
# or use yarn instead
yarn install
```

### 4. iOS Setup (Mac Only)

#### Install CocoaPods Dependencies

```bash
cd ios
pod install
cd ..
```

**Troubleshooting**:
- If `pod install` fails, try: `pod install --repo-update`
- If you get Ruby errors: `sudo gem install cocoapods`

### 5. Android Setup

#### Configure Environment Variables

Add to your `~/.bash_profile` or `~/.zshrc`:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then reload:
```bash
source ~/.bash_profile
# or
source ~/.zshrc
```

#### Verify Android Setup

```bash
adb devices
# Should list connected devices/emulators
```

### 6. Running the App

#### Start Metro Bundler (in one terminal)

```bash
npm start
# or
npx react-native start
```

Keep this terminal running.

#### Run on iOS (in another terminal)

```bash
npm run ios
# or
npx react-native run-ios
```

**Options**:
```bash
# Specific simulator
npx react-native run-ios --simulator="iPhone 14 Pro"

# Specific device
npx react-native run-ios --device "Your iPhone"
```

#### Run on Android (in another terminal)

First, start an Android emulator or connect a physical device.

```bash
npm run android
# or
npx react-native run-android
```

## Project Configuration

### Icon Setup (react-native-vector-icons)

#### iOS Configuration

Already configured in the project. Icons should work out of the box after `pod install`.

If icons don't show:
1. Open `ios/FoodieApp.xcworkspace` in Xcode
2. Build the project (Cmd+B)
3. Clean build folder (Cmd+Shift+K)
4. Rebuild

#### Android Configuration

Icons are automatically configured. If you see squares instead of icons:

1. Clean the project:
```bash
cd android
./gradlew clean
cd ..
```

2. Rebuild:
```bash
npm run android
```

### AsyncStorage Configuration

Already configured in the project. No additional setup needed.

## Common Issues and Solutions

### Issue 1: "Command not found: react-native"

**Solution**:
```bash
npm install -g react-native-cli
# or use npx
npx react-native <command>
```

### Issue 2: Metro bundler port already in use

**Solution**:
```bash
# Kill the process on port 8081
npx react-native start --reset-cache --port 8088
```

### Issue 3: Build failures on iOS

**Solutions**:
```bash
# Clean and rebuild
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Issue 4: Build failures on Android

**Solutions**:
```bash
# Clean gradle
cd android
./gradlew clean
cd ..

# Clear cache
npm start -- --reset-cache
```

### Issue 5: Images not loading

**Solution**: 
- Ensure you have internet connection
- Use valid image URLs
- Check if the image URL is accessible in a browser

### Issue 6: AsyncStorage warnings

**Solution**: These are warnings only and don't affect functionality. The app is already configured correctly.

## Development Workflow

### Making Changes

1. Edit files in `src/` directory
2. Save the file
3. Metro bundler will auto-reload the app
4. See changes immediately (Fast Refresh)

### Forcing a Reload

- **iOS Simulator**: Cmd+R
- **Android Emulator**: R+R (press R twice)
- **Both**: Shake device/emulator and select "Reload"

### Opening Dev Menu

- **iOS Simulator**: Cmd+D
- **Android Emulator**: Cmd+M (Mac) or Ctrl+M (Windows/Linux)
- **Physical Device**: Shake device

### Debugging

1. Open Chrome DevTools:
   - Open dev menu
   - Select "Debug"
   - Opens `http://localhost:8081/debugger-ui`

2. Use React Native Debugger (recommended):
   ```bash
   brew install --cask react-native-debugger
   ```

## Testing the App

### Manual Testing Checklist

- [ ] Navigate to all tabs
- [ ] Browse recipes
- [ ] Filter by categories
- [ ] View recipe details
- [ ] Favorite/unfavorite recipes
- [ ] Create new recipe
- [ ] Edit existing recipe
- [ ] Delete recipe
- [ ] Pull to refresh on all screens

### Test Data

The app comes with 8 mock recipes. You can:
- Add your own recipes in "My Food" tab
- Favorite any recipe
- Test all features with existing data

## Building for Production

### iOS

```bash
# In Xcode
1. Open ios/FoodieApp.xcworkspace
2. Select "Generic iOS Device" or your device
3. Product > Archive
4. Follow App Store Connect upload process
```

### Android

```bash
cd android
./gradlew assembleRelease
# APK will be in: android/app/build/outputs/apk/release/
```

## Environment Setup Verification

Run this script to verify your setup:

```bash
# Check Node
node --version

# Check npm
npm --version

# Check React Native
npx react-native --version

# Check iOS (Mac only)
xcodebuild -version

# Check Android
adb version

# Check CocoaPods (Mac only)
pod --version
```

All commands should return version numbers without errors.

## Additional Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)
- [Vector Icons Directory](https://oblador.github.io/react-native-vector-icons/)

## Next Steps

After successful setup:

1. ✅ Explore the app features
2. ✅ Review the code structure
3. ✅ Make small modifications to understand the flow
4. ✅ Add your own recipes
5. ✅ Customize the theme
6. ✅ Add new features

## Getting Help

If you encounter issues not covered here:

1. Check the main README.md
2. Review React Native documentation
3. Search for the error message online
4. Check React Native GitHub issues

---

**Happy Coding! 🚀**
