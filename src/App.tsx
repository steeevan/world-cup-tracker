import { useMemo, useState } from "react";
import { useEngine } from "./hooks/useEngine";
import { AppHeader } from "./components/AppHeader";
import { FilterBar, type FilterKey } from "./components/FilterBar";
import { MatchGrid } from "./components/MatchGrid";
import { MatchDetail } from "./components/MatchDetail";
import { StadiumGoo } from "./components/StadiumGoo";
import { IntroLoader } from "./components/IntroLoader";

const INTRO_KEY = "gs_intro_seen";

export default function App() {
  const { matches, controls } = useEngine();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Show the intro banner only on the first load of a session.
  const [showIntro, setShowIntro] = useState(
    () => sessionStorage.getItem(INTRO_KEY) === null,
  );

  const dismissIntro = () => {
    sessionStorage.setItem(INTRO_KEY, "1");
    setShowIntro(false);
  };

  const counts = useMemo(() => {
    const c: Record<FilterKey, number> = {
      all: matches.length,
      live: 0,
      halftime: 0,
      finished: 0,
      scheduled: 0,
    };
    for (const m of matches) c[m.status]++;
    return c;
  }, [matches]);

  const visible = useMemo(
    () => (filter === "all" ? matches : matches.filter((m) => m.status === filter)),
    [matches, filter],
  );

  const liveCount = counts.live + counts.halftime;
  const totalGoals = useMemo(
    () => matches.reduce((sum, m) => sum + m.score.home + m.score.away, 0),
    [matches],
  );

  const selected = selectedId ? matches.find((m) => m.id === selectedId) ?? null : null;

  return (
    <>
      {showIntro && <IntroLoader onFinish={dismissIntro} />}
      <div className="pitch-bg" />
      <StadiumGoo />
      <div className="app">
        <AppHeader controls={controls} liveCount={liveCount} totalGoals={totalGoals} />

        <div className="board-head">
          <h1 className="board-title">
            Match Day <span>·</span> Round of 16
          </h1>
          <FilterBar active={filter} counts={counts} onChange={setFilter} />
        </div>

        <MatchGrid matches={visible} onOpen={setSelectedId} />

        <footer className="app-foot">
          <span>
            Simulated live data · {matches.length} fixtures · updates every second
          </span>
          <span className="app-foot-dim">
            {controls.isPaused ? "Paused" : `Running at ${controls.speed}× speed`}
          </span>
        </footer>
      </div>

      <MatchDetail match={selected} onClose={() => setSelectedId(null)} />
    </>
  );
}
