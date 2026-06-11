export type FilterKey = "all" | "live" | "halftime" | "finished" | "scheduled";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "live", label: "Live" },
  { key: "halftime", label: "Half time" },
  { key: "scheduled", label: "Upcoming" },
  { key: "finished", label: "Finished" },
];

export function FilterBar({
  active,
  counts,
  onChange,
}: {
  active: FilterKey;
  counts: Record<FilterKey, number>;
  onChange: (k: FilterKey) => void;
}) {
  return (
    <nav className="filter-bar" aria-label="Filter matches">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={`filter-chip ${active === f.key ? "active" : ""}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
          <span className="filter-count">{counts[f.key]}</span>
        </button>
      ))}
    </nav>
  );
}
