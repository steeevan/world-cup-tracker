import type { Match } from "../sim/types";
import { MatchCard } from "./MatchCard";

export function MatchGrid({
  matches,
  onOpen,
}: {
  matches: Match[];
  onOpen: (id: string) => void;
}) {
  if (matches.length === 0) {
    return (
      <div className="grid-empty">
        <p>No matches match this filter right now.</p>
      </div>
    );
  }
  return (
    <div className="match-grid">
      {matches.map((m) => (
        <MatchCard key={m.id} match={m} onOpen={onOpen} />
      ))}
    </div>
  );
}
