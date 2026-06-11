// Reusable SVG "gooey"/metaball filter. Apply `filter: url(#<id>)` to a
// container whose blurred children should melt together. Adapted from the
// original to drop the Tailwind classes (this project doesn't use Tailwind) —
// the SVG is hidden via the `.goo-svg` rule in index.css instead.
const GooeyFilter = ({
  id = "goo-filter",
  strength = 10,
}: {
  id?: string;
  strength?: number;
}) => {
  return (
    <svg className="goo-svg" aria-hidden focusable="false">
      <defs>
        <filter id={id}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={strength} result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
};

export { GooeyFilter };
