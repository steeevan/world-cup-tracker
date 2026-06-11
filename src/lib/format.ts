import type { Match, EventType } from "../sim/types";

/** Clock label for a match card, e.g. "67'", "45+2'", "HT", "FT". */
export function clockLabel(m: Match): string {
  switch (m.status) {
    case "scheduled":
      return "—";
    case "halftime":
      return "HT";
    case "finished":
      return "FT";
    case "live": {
      const base = m.half === 1 ? 45 : 90;
      if (m.stoppage > 0) {
        return `${base}+${m.stoppage}'`;
      }
      return `${m.minute}'`;
    }
  }
}

export function statusLabel(m: Match): string {
  switch (m.status) {
    case "scheduled":
      return "Kicks off soon";
    case "halftime":
      return "Half time";
    case "finished":
      return "Full time";
    case "live":
      return m.half === 1 ? "1st half" : "2nd half";
  }
}

export const EVENT_GLYPH: Record<EventType, string> = {
  goal: "⚽",
  yellow: "🟨",
  red: "🟥",
  sub: "🔁",
  shot: "↗",
  save: "🧤",
  corner: "⛳",
};

export const EVENT_LABEL: Record<EventType, string> = {
  goal: "Goal",
  yellow: "Yellow card",
  red: "Red card",
  sub: "Substitution",
  shot: "Shot",
  save: "Save",
  corner: "Corner",
};
