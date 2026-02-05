import { useEffect, useState } from "react";
import "./App.css";
import { getLeagues } from "./api/leaguesApi";
import { fetchBadges } from "./api/badgeApi";
import type { League, SeasonBadge } from "./types/league";
import { LeagueCard } from "./components/leagueCard";
import { BadgeCard } from "./components/badgeCard";

function App() {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [badges, setBadges] = useState<SeasonBadge[]>([]);
  const [sportType, setSportType] = useState<string>("all");
  const [leagueName, setLeagueName] = useState<string>("");

  useEffect(() => {
    getLeagues()
      .then(setLeagues)
      .catch(() => console.log("Failed to load leagues"));
  }, []);

  const handleLeagueClick = async (leagueId: string) => {
    try {
      const data = await fetchBadges(leagueId);
      setBadges(data);
    } catch {
      setBadges([]);
      console.log("Failed to fetch badges");
    }
  };

  const filteredLeagues = leagues.filter(
    ({ strLeague, strSport }) =>
      strLeague.toLowerCase().includes(leagueName.toLowerCase()) &&
      (sportType === "all" || strSport === sportType)
  );

  const sportTypes = [...new Set(leagues.map(({ strSport }) => strSport))];

  return (
    <div className="page">
      <div className="header">
        <h1>Sports League</h1>
        <div className="filters">
          <label>
            Search by league name:
            <input
              placeholder="Enter League Name"
              value={leagueName}
              onChange={(e) => setLeagueName(e.target.value)}
            />
          </label>
          <label>
            Select Sport Type:
            <select value={sportType} onChange={(e) => setSportType(e.target.value)}>
              <option value="all">All</option>
              {sportTypes.map((sport) => (
                <option key={sport} value={sport}>
                  {sport}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div className="main">
        <LeagueCard filteredLeagues={filteredLeagues} onClick={handleLeagueClick} />
        <div className="badge-panel">
          <BadgeCard badges={badges} />
        </div>
      </div>
    </div>
  );
}

export default App;
