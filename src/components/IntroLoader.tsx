import { useEffect, useState } from "react";
import { ShaderCanvas } from "./ShaderCanvas";

const HOLD_MS = 2300; // how long the banner shows before it starts leaving
const FADE_MS = 700; // fade-out duration (matches CSS)

// Full-screen first-load banner: themed WebGL shader behind the GROUPSTAGE
// wordmark and a loading bar, then it fades out and unmounts.
export function IntroLoader({ onFinish }: { onFinish: () => void }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLeaving(true), HOLD_MS);
    const t2 = window.setTimeout(onFinish, HOLD_MS + FADE_MS);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onFinish]);

  return (
    <div className={`intro ${leaving ? "leaving" : ""}`} role="status" aria-label="Loading">
      <ShaderCanvas />
      <div className="intro-scrim" />

      <div className="intro-content">
        <span className="intro-kicker">FIFA World Cup · Live</span>
        <h1 className="intro-title">GROUPSTAGE</h1>
        <p className="intro-sub">Loading today’s matches…</p>

        <div className="intro-bar">
          <span className="intro-bar-fill" />
        </div>
      </div>
    </div>
  );
}
