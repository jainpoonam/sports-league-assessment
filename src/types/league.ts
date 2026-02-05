export interface League {
    idLeague: string;
    strLeague: string;
    strSport: string;
    strLeagueAlternate: string;
}

export interface AllLeaguesResponse {
    leagues: League[];
}

export interface SeasonBadge {
    strSeason: string;
    strBadge: string;
  }

export interface BadgesResponse {
    seasons: SeasonBadge[];
}