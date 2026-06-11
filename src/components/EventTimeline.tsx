import type { Match } from "../sim/types";
import { EVENT_GLYPH, EVENT_LABEL } from "../lib/format";

// Vertical event feed for the detail overlay. Home events align left,
// away events align right, newest first.
export function EventTimeline({ match }: { match: Match }) {
  const events = [...match.events].reverse();

  if (events.length === 0) {
    return <p className="timeline-empty">No key events yet — kick-off imminent.</p>;
  }

  return (
    <ol className="timeline">
      {events.map((e) => {
        const team = e.side === "home" ? match.home : match.away;
        const isGoal = e.type === "goal";
        return (
          <li key={e.id} className={`timeline-item ${e.side} ${isGoal ? "goal" : ""}`}>
            <span className="timeline-min">{e.minute}'</span>
            <span className="timeline-glyph">{EVENT_GLYPH[e.type]}</span>
            <span className="timeline-body">
              <strong>{e.player}</strong>
              <span className="timeline-meta">
                {EVENT_LABEL[e.type]} · {team.code}
                {e.detail ? ` · ${e.detail}` : ""}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
