import { GooeyFilter } from "./GooeyFilter";

// Ambient metaball glow for the stadium backdrop. The blobs drift and merge
// through the gooey filter, tinted with the brand lime + a hint of live-red so
// it reads as part of the GROUPSTAGE theme rather than a generic effect.
export function StadiumGoo() {
  return (
    <>
      <GooeyFilter id="goo-filter" strength={14} />
      <div className="goo-stage" aria-hidden>
        <div className="goo-field">
          <span className="goo-blob b1" />
          <span className="goo-blob b2" />
          <span className="goo-blob b3" />
          <span className="goo-blob b4" />
          <span className="goo-blob b5" />
        </div>
      </div>
    </>
  );
}
