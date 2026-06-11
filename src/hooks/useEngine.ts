import { useEffect, useReducer, useRef } from "react";
import { MatchEngine } from "../sim/engine";
import type { Match, EngineControls } from "../sim/types";

// ============================================================
// useEngine — owns a single MatchEngine instance, drives the
// interval, and forces a React re-render on every tick/notify.
// The engine mutates Match objects in place, so we re-render on
// a version bump rather than relying on reference equality.
// ============================================================

export interface EngineState {
  matches: Match[];
  controls: EngineControls;
}

export function useEngine(): EngineState {
  const engineRef = useRef<MatchEngine | null>(null);
  if (engineRef.current === null) {
    engineRef.current = new MatchEngine();
  }
  const engine = engineRef.current;

  const [, forceRender] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    const unsubscribe = engine.subscribe(forceRender);
    engine.start();
    return () => {
      unsubscribe();
      engine.stop();
    };
  }, [engine]);

  const controls: EngineControls = {
    isPaused: engine.paused,
    speed: engine.speed,
    pause: () => engine.setPaused(true),
    resume: () => engine.setPaused(false),
    toggle: () => engine.setPaused(!engine.paused),
    setSpeed: (s) => engine.setSpeed(s),
    restart: () => engine.restart(),
  };

  return { matches: engine.getMatches(), controls };
}
