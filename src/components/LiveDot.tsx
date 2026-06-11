import type { Match } from "../sim/types";

/** A small status pip: pulsing red for live, neutral otherwise. */
export function LiveDot({ status }: { status: Match["status"] }) {
  const cls =
    status === "live"
      ? "live"
      : status === "halftime"
        ? "ht"
        : status === "finished"
          ? "ft"
          : "scheduled";
  return <span className={`live-dot ${cls}`} aria-hidden />;
}
