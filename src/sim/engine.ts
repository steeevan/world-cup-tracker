import type {
  Match,
  MatchEvent,
  MatchStatus,
  TeamStats,
  EventType,
} from "./types";
import { FIXTURES, TEAMS, PLAYER_NAMES, type FixtureDef } from "./data";

// ============================================================
// MatchEngine — a self-contained, ticking match-day simulator.
//
// One setInterval advances a shared sim-clock. Each live match
// derives its half/minute/status from the clock, and newly
// elapsed minutes roll probabilistic events (shots, goals,
// cards, corners) that accumulate into live stats.
//
// React subscribes via subscribe(); the seam where a real data
// provider would replace the simulator is notify().
// ============================================================

const HALFTIME_BREAK = 6; // raw sim-minutes the clock "pauses" at the break
const TICK_MS = 1000;

type Listener = () => void;

/** Private per-match simulation bookkeeping kept off the public Match shape. */
interface SimState {
  kickoffOffset: number;
  stoppage1: number;
  stoppage2: number;
  /** highest integer match-minute already simulated for events */
  lastMinute: number;
  /** target home possession the value eases toward */
  possessionTarget: number;
  /** structural bias (a stronger side tends to hold the ball) */
  homeBias: number;
}

let idCounter = 0;
const uid = (prefix: string) => `${prefix}_${idCounter++}`;

const rand = () => Math.random();
const chance = (p: number) => Math.random() < p;
const randInt = (min: number, max: number) =>
  min + Math.floor(Math.random() * (max - min + 1));
const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function emptyStats(): TeamStats {
  return {
    possession: 50,
    shots: 0,
    shotsOnTarget: 0,
    corners: 0,
    fouls: 0,
    yellow: 0,
    red: 0,
    xg: 0,
  };
}

function playerFor(teamId: string): string {
  return pick(PLAYER_NAMES[teamId] ?? ["Player"]);
}

export class MatchEngine {
  private matches: Match[] = [];
  private sim = new Map<string, SimState>();
  private listeners = new Set<Listener>();
  private timer: ReturnType<typeof setInterval> | null = null;

  /** sim-minutes since the match-day reference point */
  private clock = 0;
  public speed = 1; // sim-minutes advanced per real second
  public paused = false;

  constructor() {
    this.build();
  }

  // ---- lifecycle ------------------------------------------------------
  private build() {
    idCounter = 0;
    this.clock = 0;
    this.matches = FIXTURES.map((f) => this.makeMatch(f));
    // Fast-forward to "now": fill in games that kicked off before load so the
    // grid opens mid-action rather than all-scheduled.
    this.recompute(/* initial */ true);
  }

  private makeMatch(f: FixtureDef): Match {
    const home = TEAMS[f.home];
    const away = TEAMS[f.away];
    const id = `m_${f.home}_${f.away}`;
    this.sim.set(id, {
      kickoffOffset: f.kickoffOffset,
      stoppage1: randInt(1, 3),
      stoppage2: randInt(2, 5),
      lastMinute: -1,
      possessionTarget: 50,
      homeBias: randInt(-12, 12),
    });
    return {
      id,
      home,
      away,
      stage: f.stage,
      venue: f.venue,
      status: "scheduled",
      half: 1,
      minute: 0,
      stoppage: 0,
      score: { home: 0, away: 0 },
      events: [],
      stats: { home: emptyStats(), away: emptyStats() },
    };
  }

  start() {
    if (this.timer) return;
    this.timer = setInterval(() => this.tick(), TICK_MS);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  restart() {
    this.matches = [];
    this.sim.clear();
    this.build();
    this.notify();
  }

  // ---- controls -------------------------------------------------------
  setPaused(p: boolean) {
    this.paused = p;
    this.notify();
  }
  setSpeed(s: number) {
    this.speed = s;
    this.notify();
  }

  // ---- subscription ---------------------------------------------------
  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  private notify() {
    this.listeners.forEach((l) => l());
  }

  getMatches(): Match[] {
    return this.matches;
  }

  // ---- simulation core ------------------------------------------------
  private tick() {
    if (this.paused) return;
    this.clock += this.speed;
    this.recompute(false);

    // Loop the match-day so the board never goes permanently static.
    if (this.matches.every((m) => m.status === "finished")) {
      this.restart();
      return;
    }
    this.notify();
  }

  /** Derive every match's status/minute from the shared clock and roll
   *  events for any newly elapsed minutes. */
  private recompute(initial: boolean) {
    for (const match of this.matches) {
      const s = this.sim.get(match.id)!;
      const raw = this.clock - s.kickoffOffset; // minutes since this kickoff

      const firstHalfEnd = 45 + s.stoppage1;
      const breakEnd = firstHalfEnd + HALFTIME_BREAK;
      const secondHalfEnd = breakEnd + 45 + s.stoppage2;

      let status: MatchStatus;
      let half: 1 | 2 = 1;
      let minute = 0;
      let stoppage = 0;

      if (raw < 0) {
        status = "scheduled";
        minute = 0;
      } else if (raw < firstHalfEnd) {
        status = "live";
        half = 1;
        minute = Math.min(Math.floor(raw), 45 + s.stoppage1);
        stoppage = minute > 45 ? minute - 45 : 0;
      } else if (raw < breakEnd) {
        status = "halftime";
        half = 1;
        minute = 45;
        stoppage = s.stoppage1;
      } else if (raw < secondHalfEnd) {
        status = "live";
        half = 2;
        minute = Math.min(45 + Math.floor(raw - breakEnd), 90 + s.stoppage2);
        stoppage = minute > 90 ? minute - 90 : 0;
      } else {
        status = "finished";
        half = 2;
        minute = 90 + s.stoppage2;
      }

      // Roll events for each integer match-minute we have newly entered while
      // the ball is in play (skip the halftime freeze and scheduled state).
      const inPlay = status === "live";
      if (inPlay || status === "finished" || status === "halftime") {
        const target = minute;
        for (let mnt = s.lastMinute + 1; mnt <= target; mnt++) {
          // Only simulate live-play minutes; halftime/post are just markers.
          const playable =
            mnt <= firstHalfEnd || (mnt > 45 && mnt <= 90 + s.stoppage2);
          if (mnt >= 1 && playable) this.simulateMinute(match, s, mnt);
        }
        s.lastMinute = Math.max(s.lastMinute, target);
      }

      match.status = status;
      match.half = half;
      match.minute = minute;
      match.stoppage = stoppage;
    }
    if (initial) {
      // nothing extra; recompute already populated past minutes
    }
  }

  /** Simulate a single match-minute: possession drift + probabilistic events. */
  private simulateMinute(match: Match, s: SimState, minute: number) {
    // ---- possession easing ----
    if (chance(0.18) || s.possessionTarget === 50) {
      s.possessionTarget = clamp(50 + s.homeBias + randInt(-16, 16), 22, 78);
    }
    const cur = match.stats.home.possession;
    const next = Math.round(cur + (s.possessionTarget - cur) * 0.25);
    match.stats.home.possession = clamp(next, 18, 82);
    match.stats.away.possession = 100 - match.stats.home.possession;

    // ---- which side is more likely to act this minute ----
    const sideRoll = rand() * 100;
    const side: "home" | "away" =
      sideRoll < match.stats.home.possession ? "home" : "away";
    const atk = side === "home" ? match.stats.home : match.stats.away;
    const teamId = side === "home" ? match.home.id : match.away.id;

    // ---- shot sequence ----
    if (chance(0.17)) {
      atk.shots += 1;
      if (chance(0.42)) {
        // on target
        atk.shotsOnTarget += 1;
        if (chance(0.34)) {
          // GOAL
          atk.xg += round1(0.25 + rand() * 0.45);
          match.score[side] += 1;
          this.addEvent(match, {
            minute,
            type: "goal",
            side,
            player: playerFor(teamId),
            detail: chance(0.5) ? `assist ${playerFor(teamId)}` : undefined,
          });
        } else {
          atk.xg += round1(0.05 + rand() * 0.18);
          this.addEvent(match, {
            minute,
            type: "save",
            side,
            player: playerFor(teamId),
          });
        }
      } else {
        // off target
        atk.xg += round1(rand() * 0.09);
      }
    }

    // ---- corners ----
    if (chance(0.1)) atk.corners += 1;

    // ---- fouls / cards ----
    if (chance(0.2)) {
      const foulSide: "home" | "away" = chance(0.5) ? "home" : "away";
      const fteam = foulSide === "home" ? match.stats.home : match.stats.away;
      const fid = foulSide === "home" ? match.home.id : match.away.id;
      fteam.fouls += 1;
      if (chance(0.14)) {
        fteam.yellow += 1;
        this.addEvent(match, {
          minute,
          type: "yellow",
          side: foulSide,
          player: playerFor(fid),
        });
      } else if (chance(0.01)) {
        fteam.red += 1;
        this.addEvent(match, {
          minute,
          type: "red",
          side: foulSide,
          player: playerFor(fid),
        });
      }
    }
  }

  private addEvent(match: Match, e: Omit<MatchEvent, "id">) {
    match.events.push({ id: uid("e"), ...e });
  }
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}
function round1(v: number) {
  return Math.round(v * 10) / 10;
}

export type { Match, MatchEvent, EventType, MatchStatus };
