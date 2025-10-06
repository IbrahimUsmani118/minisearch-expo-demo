const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Exclude filter-system-files from Metro's file watching to avoid duplicate file errors
config.resolver.blockList = [
  /filter-system-files\/.*/,
];

// Add cjs to source extensions
config.resolver.sourceExts.push('cjs');

// Add json to asset extensions  
config.resolver.assetExts.push('json');

module.exports = config;
