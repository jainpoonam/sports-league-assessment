import type { AllLeaguesResponse, League } from "../types/league";

const LEAGUE_URL = 'https://www.thesportsdb.com/api/v1/json/3/all_leagues.php'

export const getLeagues = async(): Promise<League[]> => {
    const response = await fetch(LEAGUE_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch leagues');
    }
    const data: AllLeaguesResponse= await response.json();
    return data.leagues ?? [];
}