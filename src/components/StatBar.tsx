// A two-sided comparison bar: home value on the left, away on the right,
// width proportional to each side's share of the total.
export function StatBar({
  label,
  home,
  away,
  homeColor,
  awayColor,
  format,
}: {
  label: string;
  home: number;
  away: number;
  homeColor: string;
  awayColor: string;
  format?: (v: number) => string;
}) {
  const total = home + away;
  const homePct = total === 0 ? 50 : (home / total) * 100;
  const fmt = format ?? ((v: number) => String(v));

  return (
    <div className="statbar">
      <div className="statbar-row">
        <span className="statbar-val">{fmt(home)}</span>
        <span className="statbar-label">{label}</span>
        <span className="statbar-val">{fmt(away)}</span>
      </div>
      <div className="statbar-track">
        <span
          className="statbar-fill home"
          style={{ width: `${homePct}%`, background: homeColor }}
        />
        <span
          className="statbar-fill away"
          style={{ width: `${100 - homePct}%`, background: awayColor }}
        />
      </div>
    </div>
  );
}
