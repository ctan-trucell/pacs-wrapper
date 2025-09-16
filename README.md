# PACS Wrapper

A React Native Expo application that wraps a web-based PACS (Picture Archiving and Communication System) interface using WebView.

## Overview

This project provides a mobile wrapper for a PACS system, allowing users to access PACS functionality through a native mobile app interface. The app uses React Native WebView to display the web-based PACS interface within a mobile application.

## Features

- Cross-platform mobile app (iOS and Android)
- WebView integration for PACS web interface
- Safe area handling for different device screens
- JavaScript and DOM storage enabled
- Mixed content support for various PACS configurations

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure the PACS URL:**
   - Open `app/index.tsx`
   - Change the `uri` property in the WebView component from `'https://example.com'` to your actual PACS system URL
   - Example:
     ```tsx
     <WebView
       source={{ uri: 'https://your-pacs-system.com' }}
       // ... other props
     />
     ```

3. **Run the app:**
   
   **Using Expo Go:**
   ```bash
   npx expo start
   ```
   - This will start the development server and show a QR code
   - Install the Expo Go app on your mobile device
   - Scan the QR code with Expo Go to run the app on your device
   - The app will automatically reload when you make changes
   
   **Using Tunnel (for testing on different networks):**
   ```bash
   npx expo start --tunnel
   ```
   - Use tunnel mode when your mobile device and computer are on different networks
   - Useful for testing on devices connected to different WiFi networks or cellular data
   - Note: Tunnel mode may be slower than local development

## Configuration

### WebView Settings

The WebView is configured with the following settings for optimal PACS compatibility:

- **JavaScript Enabled**: Allows interactive PACS features
- **DOM Storage Enabled**: Supports local storage for PACS data
- **Origin Whitelist**: Set to `['*']` for maximum compatibility
- **Mixed Content Mode**: Set to `always` to handle both HTTP and HTTPS content
- **Loading State**: Shows loading indicator while PACS loads

### Customization

You can modify the WebView behavior by editing the props in `app/index.tsx`:

```tsx
<WebView
  source={{ uri: 'YOUR_PACS_URL_HERE' }}
  javaScriptEnabled={true}
  domStorageEnabled={true}
  originWhitelist={['*']}
  mixedContentMode="always"
  startInLoadingState={true}
  // Add additional props as needed
/>
```

## Project Structure

```
pacs-wrapper/
├── app/
│   ├── index.tsx          # Main screen with WebView
│   ├── _layout.tsx        # App layout configuration
│   └── +not-found.tsx     # 404 error page
├── components/            # Reusable UI components
├── constants/             # App constants and colors
├── hooks/                 # Custom React hooks
└── assets/               # Images, fonts, and other assets
```

## Building for Production

1. **Configure EAS Build** (if using Expo Application Services):
   ```bash
   npx eas build:configure
   ```

2. **Build for platforms:**
   ```bash
   # Build for Android
   npx eas build --platform android
   
   # Build for iOS
   npx eas build --platform ios
   ```