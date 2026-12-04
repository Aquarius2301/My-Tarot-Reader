/**
 * Enum for user roles in the application.
 */
export const USER_ROLE = ["registered", "pro", "admin"] as const;

export type UserRole = (typeof USER_ROLE)[number];

/**
 * Lifecycle of a PayOS payment order (backend `PaymentOrderStatus`,
 * serialized lower-cased).
 */
export const PAYMENT_ORDER_STATUS = [
  "pending",
  "paid",
  "cancelled",
  "expired",
  "failed",
] as const;

export type PaymentOrderStatus = (typeof PAYMENT_ORDER_STATUS)[number];

/**
 * Anonymous activity types shown in the live feed, matching the backend
 * `activityType` values.
 */
export const LIVE_FEED_ACTIVITY_TYPE = [
  "tarot_draw",
  "ai_tarot",
  "ai_deep_tarot",
] as const;

export type LiveFeedActivityType = (typeof LIVE_FEED_ACTIVITY_TYPE)[number];
