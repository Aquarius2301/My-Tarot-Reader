import type { GetLiveFeedResult } from "@/types";
import axiosClient from "./config.api";
import { API_URL } from "./url.api";

export const liveFeedApi = {
  getRecent: (limit = 10): Promise<GetLiveFeedResult> =>
    axiosClient.get(API_URL.liveFeed.getRecent, { params: { limit } }),
};
