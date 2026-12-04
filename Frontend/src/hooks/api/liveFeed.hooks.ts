import { liveFeedApi } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { GET_LIVE_FEED_QUERY_KEY } from "./queryKey";

export const useGetLiveFeed = (limit = 10) =>
  useQuery({
    queryKey: [...GET_LIVE_FEED_QUERY_KEY, limit],
    queryFn: () => liveFeedApi.getRecent(limit),
    refetchInterval: 30_000,
  });
