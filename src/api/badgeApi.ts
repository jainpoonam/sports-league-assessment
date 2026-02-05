import type { SeasonBadge, BadgesResponse } from "../types/league";

const BADGE_URL =
  "https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php";

const CACHE_TTL = 300000; 

type CacheEntry = {
  data: SeasonBadge[];
  timestamp: number;
};

const badgeCache = new Map<string, CacheEntry>();

export const fetchBadges = async (
  leagueId: string
): Promise<SeasonBadge[]> => {
  const cached = badgeCache.get(leagueId);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  badgeCache.delete(leagueId);
  const url = `${BADGE_URL}?badge=1&id=${leagueId}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Failed to fetch badges");
  }

  const data :BadgesResponse = await res.json();
  const seasons: SeasonBadge[] = data.seasons ?? [];

  badgeCache.set(leagueId, {
    data: seasons,
    timestamp: Date.now(),
  });

  return seasons;
};
