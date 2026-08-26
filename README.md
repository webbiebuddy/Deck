# DECK: Professional OLED Edition (Android / Expo)

> A distraction-free, hardware-first "Social Wallet" mobile application engineered with pure OLED pitch black (`#000000`), native Expo Haptics, biometric security, wallet slot card physics, 3D isometric stack overviews, and unified deep search.

---

## 🌟 Key Features

1. **Adaptive OLED Hardware Engine**:
   - **OLED Pure Black Mode (`#000000`)**: Turn off physical display pixels on Android OLED screens to save battery and eliminate bezel borders.
   - **Studio White Mode (`#FFFFFF`)**: High-contrast day theme.
   - Integrated with `expo-status-bar` for hardware status bar matching.

2. **Precision Command Dock Navigation**:
   - Semi-transparent acrylic glass backdrop blur floating top dock.
   - Minimalist vector brand icons (GitHub, Discord, Reddit, WhatsApp, Instagram, Spotify) with active brand glow auras and notification dots.
   - Long-press and drag icon reordering powered by native `expo-haptics`.

3. **The Card Stack (Social Wallet & 3D Isometric View)**:
   - Wallet card slot slide transitions when switching between social feeds.
   - 3D 15-degree Isometric deck stack overview with live snapshot previews.

4. **Professional Utilities**:
   - **Global Deep Search**: Multi-platform real-time query modal.
   - **Pro Stream Distraction Stripper**: Clean view mode removing suggested friends and ads.

5. **Security & Onboarding**:
   - **Biometric Gateway**: Uses `expo-local-authentication` for real Android Fingerprint & FaceID unlock.
   - **OLED Vector Splash**: Animated logo drawing splash screen with 3D app slotting tray.

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- [Node.js (v18+)](https://nodejs.org/)
- [Expo Go App](https://expo.dev/go) on your Android phone or Android Studio Emulator.

### Installation & Launching

```bash
# 1. Open project directory
cd C:\Users\pande\.gemini\antigravity-ide\scratch\deck_oled_mobile

# 2. Install dependencies
npm install

# 3. Start Expo development server
npx expo start
```

Press `a` in the terminal to launch on your connected **Android Emulator**, or scan the QR code using the **Expo Go** app on your physical Android device!

---

## 📱 Publishing to Expo (Android Build / EAS)

To build and publish an APK or Android App Bundle (`.aab`) to the Google Play Store or distribute via Expo:

```bash
# 1. Install Expo Application Services (EAS) CLI globally
npm install -g eas-cli

# 2. Log in to your Expo account
eas login

# 3. Configure EAS Build
eas build:configure

# 4. Build Android APK for testing / installation
eas build -p android --profile preview

# 5. Build Android App Bundle (.aab) for Google Play Store
eas build -p android --profile production
```

---

## 🐙 Publishing to GitHub

Follow these simple steps to publish your DECK project to GitHub:

```bash
# 1. Initialize Git repository inside the mobile project directory
cd C:\Users\pande\.gemini\antigravity-ide\scratch\deck_oled_mobile
git init

# 2. Stage all project files
git add .

# 3. Create initial commit
git commit -m "feat: DECK Professional OLED Edition React Native Expo app"

# 4. Create a new repository on GitHub (https://github.com/new), then link it:
git remote add origin https://github.com/YOUR_USERNAME/deck-oled-mobile.git

# 5. Rename branch to main and push
git branch -M main
git push -u origin main
```

---

## 📂 Project Structure

```
deck_oled_mobile/
├── App.js                   # Main application entry point & state orchestrator
├── app.json                 # Expo project configuration & Android package settings
├── package.json             # React Native & Expo dependencies
├── .gitignore               # Standard git ignore rules
├── README.md                # Documentation, Expo EAS, & GitHub guide
└── src/
    ├── theme/
    │   └── theme.js         # OLED Dark (#000000) & Studio White design tokens
    ├── utils/
    │   ├── haptics.js       # Native expo-haptics tactile feedback wrapper
    │   └── mockData.js      # Social feed data (GitHub, Discord, Reddit, WhatsApp, etc.)
    └── components/
        ├── CommandBar.js     # Top floating dock & icon reordering
        ├── CardViewport.js   # Wallet card slot transition physics & Pro Stream
        ├── DeckOverview.js   # 3D 15° Isometric vertical card stack overview
        ├── DeepSearchModal.js# Global search modal across social feeds
        ├── BiometricLock.js  # Android Fingerprint / FaceID lock overlay
        ├── OnboardingSplash.js# OLED logo stroke splash & app tray flight
        └── SettingsModal.js  # Hidden system settings modal

Copyright (c) 2026 webbiebuddy . All Rights Reserved.

This software and its documentation are proprietary to [Your Name or Username]. 

No part of this software, including the source code, binaries, or assets, 
may be copied, modified, distributed, sublicensed, or used in any 
commercial or non-commercial product without the express written 
permission of the copyright holder.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
```
