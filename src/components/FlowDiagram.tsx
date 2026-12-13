/** Box height, gap between boxes (where the arrow goes), and diagram width, in SVG units. */
const BOX = 44;
const GAP = 26;
const W = 360;

/**
 * "How it works" diagram: the steps top to bottom, joined by arrows. Inline
 * SVG drawn with the theme's CSS variables, so it follows light and dark mode.
 */
const FlowDiagram = ({ steps, title }: { steps: string[]; title: string }) => {
  const height = steps.length * BOX + (steps.length - 1) * GAP;
  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      role="img"
      aria-labelledby="flow-title flow-desc"
      className="w-full max-w-sm"
      style={{ fontFamily: "inherit" }}
    >
      <title id="flow-title">{title}</title>
      <desc id="flow-desc">{steps.join(", then ")}</desc>
      <defs>
        <marker id="flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L9 5 L0 10" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="1.5" />
        </marker>
      </defs>
      {steps.map((step, i) => {
        const y = i * (BOX + GAP);
        return (
          <g key={step}>
            <rect
              x="1"
              y={y + 1}
              width={W - 2}
              height={BOX - 2}
              rx="6"
              style={{ fill: "hsl(var(--card))", stroke: i === 0 || i === steps.length - 1 ? "hsl(var(--primary))" : "hsl(var(--border))" }}
            />
            <text
              x={W / 2}
              y={y + BOX / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="15"
              style={{ fill: "hsl(var(--foreground))" }}
            >
              {step}
            </text>
            {i < steps.length - 1 && (
              <line
                x1={W / 2}
                y1={y + BOX + 3}
                x2={W / 2}
                y2={y + BOX + GAP - 5}
                stroke="hsl(var(--muted-foreground))"
                strokeWidth="1.5"
                markerEnd="url(#flow-arrow)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

export default FlowDiagram;
