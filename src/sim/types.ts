// ============================================================
// Domain types for the World Cup live tracker.
// The simulation layer is framework-agnostic; React only ever
// reads these shapes. A real data provider could produce the
// same Match objects behind MatchEngine.subscribe().
// ============================================================

export interface Team {
  id: string;
  name: string;
  /** 3-letter country code, e.g. "BRA" */
  code: string;
  /** flag emoji */
  flag: string;
  /** primary brand color (hex) used to key the card */
  color: string;
}

export type MatchStatus =
  | "scheduled"
  | "live" // first or second half in play
  | "halftime"
  | "finished";

export type Half = 1 | 2;

export type EventType =
  | "goal"
  | "yellow"
  | "red"
  | "sub"
  | "shot" // off target
  | "save" // shot on target, saved
  | "corner";

export interface MatchEvent {
  id: string;
  minute: number;
  type: EventType;
  /** which side the event belongs to */
  side: "home" | "away";
  /** player name (generated) */
  player: string;
  /** optional extra detail, e.g. assist */
  detail?: string;
}

export interface TeamStats {
  possession: number; // 0..100, home+away = 100
  shots: number;
  shotsOnTarget: number;
  corners: number;
  fouls: number;
  yellow: number;
  red: number;
  xg: number; // expected goals
}

export interface MatchStats {
  home: TeamStats;
  away: TeamStats;
}

export interface Match {
  id: string;
  home: Team;
  away: Team;
  /** group label e.g. "Group A" or stage e.g. "Round of 16" */
  stage: string;
  venue: string;
  status: MatchStatus;
  half: Half;
  /** current match minute (0..90+ ) */
  minute: number;
  /** added/stoppage time in the current half */
  stoppage: number;
  score: { home: number; away: number };
  events: MatchEvent[];
  stats: MatchStats;
}

export interface EngineControls {
  isPaused: boolean;
  /** sim-minutes advanced per real second */
  speed: number;
  pause: () => void;
  resume: () => void;
  toggle: () => void;
  setSpeed: (speed: number) => void;
  restart: () => void;
}
