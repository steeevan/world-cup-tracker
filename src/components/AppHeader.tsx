import type { EngineControls } from "../sim/types";

const SPEEDS = [1, 2, 5];

export function AppHeader({
  controls,
  liveCount,
  totalGoals,
}: {
  controls: EngineControls;
  liveCount: number;
  totalGoals: number;
}) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden>
          <svg viewBox="0 0 32 32" fill="none">
            <path
              d="M11 4h10v3a5 5 0 0 1-2 4 5 5 0 0 1 2 4v0h-10v0a5 5 0 0 1 2-4 5 5 0 0 1-2-4V4Z"
              fill="var(--accent)"
            />
            <rect x="13" y="19" width="6" height="6" rx="1" fill="var(--accent)" />
            <rect x="9" y="25" width="14" height="3" rx="1.5" fill="var(--accent)" />
          </svg>
        </span>
        <div className="brand-text">
          <span className="brand-name">GROUPSTAGE</span>
          <span className="brand-sub">World Cup · Live Tracker</span>
        </div>
      </div>

      <div className="header-stats">
        <div className="hstat">
          <span className="hstat-num live-num">{liveCount}</span>
          <span className="hstat-lbl">Live now</span>
        </div>
        <div className="hstat">
          <span className="hstat-num">{totalGoals}</span>
          <span className="hstat-lbl">Goals today</span>
        </div>
      </div>

      <div className="header-controls">
        <div className="speed-group" role="group" aria-label="Simulation speed">
          {SPEEDS.map((s) => (
            <button
              key={s}
              className={`speed-btn ${controls.speed === s ? "active" : ""}`}
              onClick={() => controls.setSpeed(s)}
            >
              {s}×
            </button>
          ))}
        </div>
        <button
          className={`ctrl-btn ${controls.isPaused ? "paused" : ""}`}
          onClick={controls.toggle}
          aria-label={controls.isPaused ? "Resume" : "Pause"}
        >
          {controls.isPaused ? "▶ Resume" : "❚❚ Pause"}
        </button>
        <button className="ctrl-btn ghost" onClick={controls.restart} aria-label="Restart match day">
          ↻
        </button>
      </div>
    </header>
  );
}
