# MiniSearch Expo Demo

This is the MiniSearch library converted to an Expo React Native app.

## Features

- **Full-text search** through 5000+ Billboard Hot 100 songs (1965-2015)
- **Real-time search** with instant results as you type
- **Auto-suggestions** for search queries
- **Fuzzy search** to handle typos and misspellings
- **Prefix search** for partial word matching
- **Field-specific search** (title, artist, or both)
- **Year filtering** to narrow down results by time period

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app on your mobile device (for testing)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code with Expo Go app on your phone, or press 'w' to open in web browser.

## How to Use

1. **Search**: Type in the search box to find songs and artists
2. **Suggestions**: Tap on any suggestion to use it as your search query
3. **Options**: Toggle fuzzy search, prefix search, and field selection
4. **Results**: View detailed information about each song including artist, year, and Billboard position

## Technical Details

- **Library**: MiniSearch v7.2.0
- **Framework**: React Native with Expo
- **Data**: Static JSON file with Billboard Hot 100 data
- **Search Features**: BM25+ ranking, fuzzy matching, prefix search, auto-suggestions

## Project Structure

```
├── App.js                 # Main React Native app component
├── app.json              # Expo configuration
├── assets/               # Static assets including data
│   └── billboard_1965-2015.json
├── package.json          # Dependencies and scripts
├── babel.config.js       # Babel configuration
└── metro.config.js       # Metro bundler configuration
```

## Search Options

- **Fuzzy Search**: Handles typos and misspellings (e.g., "ismael" finds "ishmael")
- **Prefix Search**: Matches partial words (e.g., "moto" finds "motorcycle")
- **Field Selection**: Choose to search in song titles, artist names, or both
- **Year Filtering**: Limit results to specific time periods

## Performance

- **Client-side search**: All search operations happen locally for instant results
- **Memory efficient**: Optimized for mobile devices
- **Fast indexing**: 5000+ songs indexed in milliseconds
- **Real-time suggestions**: Auto-completion updates as you type

## Converting from Web Demo

This Expo app was converted from the original HTML/JavaScript demo with the following changes:

1. **UI Components**: HTML elements replaced with React Native components
2. **Styling**: CSS replaced with StyleSheet API
3. **Data Loading**: Static JSON import instead of fetch API
4. **Event Handling**: DOM events replaced with React Native touch events
5. **Layout**: Responsive design adapted for mobile screens

The core search functionality remains identical to the original web demo.
