// auth.hooks.ts
export const AUTH_QUERY_KEY = ["auth"] as const;

// tarot.hooks.ts
export const TAROT_READING_QUERY_KEY = ["tarotReading"] as const;
export const GET_CARD_FOR_GUEST_QUERY_KEY = [
  ...TAROT_READING_QUERY_KEY,
  "getCardForGuest",
] as const;
export const GET_CARD_FOR_AUTH_QUERY_KEY = [
  ...TAROT_READING_QUERY_KEY,
  "getCardForAuth",
] as const;
export const GET_ALL_READING_QUERY_KEY = [
  ...TAROT_READING_QUERY_KEY,
  "getAll",
] as const;

// streak.hooks.ts
export const STREAK_QUERY_KEY = ["streak"] as const;
export const GET_STREAK_QUERY_KEY = [...STREAK_QUERY_KEY, "getStreak"] as const;

// liveFeed.hooks.ts
export const LIVE_FEED_QUERY_KEY = ["liveFeed"] as const;
export const GET_LIVE_FEED_QUERY_KEY = [
  ...LIVE_FEED_QUERY_KEY,
  "getRecent",
] as const;

// aiTarot.hooks.ts
export const AI_TAROT_QUERY_KEY = ["aiTarot"] as const;
export const GET_AI_TAROT_SETTINGS_QUERY_KEY = [
  ...AI_TAROT_QUERY_KEY,
  "settings",
] as const;
export const GET_AI_TAROT_BY_ID_QUERY_KEY = [
  ...AI_TAROT_QUERY_KEY,
  "getById",
] as const;
export const GET_ALL_AI_TAROT_QUERY_KEY = [
  ...AI_TAROT_QUERY_KEY,
  "getAll",
] as const;

// aiTarotAdmin.hooks.ts
export const AI_TAROT_ADMIN_QUERY_KEY = ["aiTarotAdmin"] as const;
export const GET_ADMIN_AI_TAROT_SETTINGS_QUERY_KEY = [
  ...AI_TAROT_ADMIN_QUERY_KEY,
  "settings",
] as const;

// aiDeepTarot.hooks.ts
export const AI_DEEP_TAROT_QUERY_KEY = ["aiDeepTarot"] as const;
export const GET_AI_DEEP_TAROT_BY_ID_QUERY_KEY = [
  ...AI_DEEP_TAROT_QUERY_KEY,
  "getById",
] as const;
export const GET_ALL_AI_DEEP_TAROT_QUERY_KEY = [
  ...AI_DEEP_TAROT_QUERY_KEY,
  "getAll",
] as const;

// wallet.hooks.ts
export const WALLET_QUERY_KEY = ["wallet"] as const;
export const GET_WALLET_QUERY_KEY = [...WALLET_QUERY_KEY, "getWallet"] as const;

// shop.hooks.ts
export const SHOP_QUERY_KEY = ["shop"] as const;
export const GET_PACKAGES_QUERY_KEY = [
  ...SHOP_QUERY_KEY,
  "getPackages",
] as const;
export const GET_ORDER_STATUS_QUERY_KEY = [
  ...SHOP_QUERY_KEY,
  "getOrderStatus",
] as const;

// admin.hooks.ts
export const ADMIN_QUERY_KEY = ["admin"] as const;
export const GET_TAROT_STATISTIC_QUERY_KEY = [
  ...ADMIN_QUERY_KEY,
  "getTarotStatistic",
] as const;

// shopAdmin.hooks.ts
export const SHOP_ADMIN_QUERY_KEY = ["shopAdmin"] as const;
export const GET_ADMIN_SHOP_PACKAGES_QUERY_KEY = [
  ...SHOP_ADMIN_QUERY_KEY,
  "getAll",
] as const;
