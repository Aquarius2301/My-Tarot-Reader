import type { AiDeepTarotTopic } from "@/constants";
import type { LiveFeedActivityType } from "../enums.types";

export interface GetLiveFeedItem {
  id: string;
  activityType: LiveFeedActivityType;
  createdAt: string;
  cardCode?: string | null;
  isReversed?: boolean | null;
  deepTopic?: AiDeepTarotTopic | null;
}

export interface GetLiveFeedResult {
  items: GetLiveFeedItem[];
}
