import type { SeasonBadge } from "../types/league";

interface BadgeCardProps {
  badges: SeasonBadge[];
}

export function BadgeCard({ badges }: BadgeCardProps) {
  return (
    <div className="badge-panel">
      {badges.length === 0? 
      <div className="badge-card-empty">
        No badges found. Please click on a league to see the badges.</div>
      : <div className="badge-card">
      <h2>Season Badge</h2>
      <h3>{badges[0].strSeason}</h3>
      <img src={badges[0].strBadge} alt="League badge" />
    </div>}
    </div>
  );
}
