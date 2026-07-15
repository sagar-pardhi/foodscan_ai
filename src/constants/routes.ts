export const ROUTES = {
  AUTH: {
    LOGIN: "/(auth)/login",
    REGISTER: "/(auth)/register",
  },

  APP: {
    HOME: "/(app)/(tabs)/index",
    HISTORY: "/(app)/(tabs)/history",
    FAVORITES: "/(app)/(tabs)/favorites",
    PROFILE: "/(app)/(tabs)/profile",
  },
} as const;
