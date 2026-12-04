export const API_URL = {
  auth: {
    login: "/api/auth/oauth",
    refresh: "/api/auth/refresh",
    logout: "/api/auth/logout",
    getCurrentUser: "/api/auth/me",
  },
  tarot: {
    getLastDrawnCardForGuest: "/api/tarot/guest-draw",
    createDrawForGuest: "/api/tarot/guest-draw",
    getLastDrawnCardForAuth: "/api/tarot/draw",
    createDrawForAuth: "/api/tarot/draw",
    getAllReading: "/api/tarot",
    deleteReading: "/api/tarot",
  },
  streak: {
    getStreak: "/api/streak",
    checkIn: "/api/streak/checkin",
  },
  liveFeed: {
    getRecent: "/api/live-feed",
  },
  aiTarot: {
    create: "/api/aiTarot",
    settings: "/api/aiTarot/settings",
    getById: "/api/aiTarot",
    getAll: "/api/aiTarot",
    delete: "/api/aiTarot",
  },
  aiDeepTarot: {
    createTwelveHouses: "/api/aiDeepTarot/twelveHouses",
    createTwelveMonths: "/api/aiDeepTarot/twelveMonths",
    createCrossroads: "/api/aiDeepTarot/crossroads",
    getById: "/api/aiDeepTarot",
    getAll: "/api/aiDeepTarot",
    delete: "/api/aiDeepTarot",
  },
  wallet: {
    getWallet: "/api/wallet",
    convertRedToWhite: "/api/wallet/convert",
  },
  shop: {
    packages: "/api/shop/packages",
    createOrder: "/api/shop/orders",
    getOrder: "/api/shop/orders",
  },
  admin: {
    getTarotStatistic: "/api/admin/tarot-statistic",
    shopPackages: "/api/admin/shop/packages",
    aiTarotSettings: "/api/admin/ai-tarot/settings",
    aiTarotReadingCounts: "/api/admin/ai-tarot/reading-counts",
    aiTarotReadingTypes: "/api/admin/ai-tarot/reading-types",
  },
} as const;
