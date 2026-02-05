import type { League } from "../types/league";

interface LeagueCardProps {
  filteredLeagues: League[];
  onClick: (leagueId: string) => void;
}

export function LeagueCard({ filteredLeagues, onClick }: LeagueCardProps) {


  return (
    <div className="league-list">
    {filteredLeagues.length > 0 ? (
      filteredLeagues.map((league) => (
        <div
        className="league-card"
        onClick={() => onClick(league.idLeague)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onClick(league.idLeague)}
      >
        <div>
          <h3 className="league-card-title">{league.strLeague}</h3>
          <div className="league-card-alt">{league.strLeagueAlternate}</div>
        </div>
        <div className="league-card-sport">{league.strSport}</div>
      </div>
      ))
    ) : (
      <div className="league-list-empty">No leagues found</div>
    )}
  </div>
  );
}
