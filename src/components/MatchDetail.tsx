import { useEffect } from "react";
import type { Match } from "../sim/types";
import { clockLabel, statusLabel } from "../lib/format";
import { LiveDot } from "./LiveDot";
import { StatBar } from "./StatBar";
import { EventTimeline } from "./EventTimeline";

export function MatchDetail({
  match,
  onClose,
}: {
  match: Match | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!match) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [match, onClose]);

  if (!match) return null;

  const { home, away, score, stats } = match;
  const hc = home.color;
  const ac = away.color;

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={`${home.name} versus ${away.name}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="sheet-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <header className="sheet-head">
          <div className="sheet-stage">
            {match.stage} · {match.venue}
          </div>
          <div className="sheet-score">
            <div className="sheet-team home">
              <span className="sheet-flag">{home.flag}</span>
              <span className="sheet-team-name">{home.name}</span>
            </div>
            <div className="sheet-numbers">
              <span className="sheet-goals">{score.home}</span>
              <span className="sheet-dash">–</span>
              <span className="sheet-goals">{score.away}</span>
            </div>
            <div className="sheet-team away">
              <span className="sheet-flag">{away.flag}</span>
              <span className="sheet-team-name">{away.name}</span>
            </div>
          </div>
          <div className={`sheet-clock status-${match.status}`}>
            <LiveDot status={match.status} />
            {clockLabel(match)} · {statusLabel(match)}
          </div>
        </header>

        <div className="sheet-body">
          <section className="sheet-stats">
            <h3 className="sheet-h">Match stats</h3>
            <StatBar label="Possession %" home={stats.home.possession} away={stats.away.possession} homeColor={hc} awayColor={ac} format={(v) => `${v}%`} />
            <StatBar label="Shots" home={stats.home.shots} away={stats.away.shots} homeColor={hc} awayColor={ac} />
            <StatBar label="On target" home={stats.home.shotsOnTarget} away={stats.away.shotsOnTarget} homeColor={hc} awayColor={ac} />
            <StatBar label="Expected goals (xG)" home={stats.home.xg} away={stats.away.xg} homeColor={hc} awayColor={ac} format={(v) => v.toFixed(1)} />
            <StatBar label="Corners" home={stats.home.corners} away={stats.away.corners} homeColor={hc} awayColor={ac} />
            <StatBar label="Fouls" home={stats.home.fouls} away={stats.away.fouls} homeColor={hc} awayColor={ac} />
            <StatBar label="Yellow cards" home={stats.home.yellow} away={stats.away.yellow} homeColor={hc} awayColor={ac} />
            <StatBar label="Red cards" home={stats.home.red} away={stats.away.red} homeColor={hc} awayColor={ac} />
          </section>

          <section className="sheet-timeline">
            <h3 className="sheet-h">Timeline</h3>
            <EventTimeline match={match} />
          </section>
        </div>
      </div>
    </div>
  );
}
