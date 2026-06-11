import type { CSSProperties } from "react";
import type { Match } from "../sim/types";
import { clockLabel, statusLabel, EVENT_GLYPH } from "../lib/format";
import { LiveDot } from "./LiveDot";

function lastKeyEvent(m: Match) {
  for (let i = m.events.length - 1; i >= 0; i--) {
    const e = m.events[i];
    if (e.type === "goal" || e.type === "red" || e.type === "yellow") return e;
  }
  return null;
}

export function MatchCard({
  match,
  onOpen,
}: {
  match: Match;
  onOpen: (id: string) => void;
}) {
  const { home, away, score, status } = match;
  const ev = lastKeyEvent(match);
  const homePoss = match.stats.home.possession;

  return (
    <button
      className={`card status-${status}`}
      onClick={() => onOpen(match.id)}
      style={
        {
          "--home-color": home.color,
          "--away-color": away.color,
        } as CSSProperties
      }
    >
      <header className="card-head">
        <span className="card-stage">{match.stage}</span>
        <span className={`card-clock status-${status}`}>
          <LiveDot status={status} />
          {clockLabel(match)}
        </span>
      </header>

      <div className="card-teams">
        <TeamRow flag={home.flag} code={home.code} name={home.name} score={score.home} />
        <TeamRow flag={away.flag} code={away.code} name={away.name} score={score.away} />
      </div>

      <div className="card-poss" aria-label="possession">
        <span className="card-poss-fill" style={{ width: `${homePoss}%`, background: home.color }} />
        <span className="card-poss-fill" style={{ width: `${100 - homePoss}%`, background: away.color }} />
      </div>

      <footer className="card-foot">
        {ev ? (
          <span className="card-event">
            <span className="card-event-glyph">{EVENT_GLYPH[ev.type]}</span>
            {ev.minute}' {ev.player}
          </span>
        ) : (
          <span className="card-event muted">{statusLabel(match)}</span>
        )}
        <span className="card-venue">{match.venue}</span>
      </footer>
    </button>
  );
}

function TeamRow({
  flag,
  code,
  name,
  score,
}: {
  flag: string;
  code: string;
  name: string;
  score: number;
}) {
  return (
    <div className="team-row">
      <span className="team-flag">{flag}</span>
      <span className="team-code">{code}</span>
      <span className="team-name">{name}</span>
      <span className="team-score">{score}</span>
    </div>
  );
}
