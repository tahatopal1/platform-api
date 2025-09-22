const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.platforms = ["ios", "android", "native", "web"];
config.resolver.sourceExts = [...config.resolver.sourceExts, "jsx"];
config.resolver.resolverMainFields = ["react-native", "browser", "main"];
module.exports = config;
