/**
 * NIDataGraphic — abstracted software/data graphic following the NI
 * Data/Software Graphics rules (DESIGN.md §2 + Art/Illustration):
 *   - predominantly TWO-COLOR: white + NI Power Green (monotone white ok)
 *   - built on a proportional grid with a 2px stroke that scales
 *   - approved ground: NI Forest Green; keep AA-legible on solid color
 *   - animate meaningfully (drawing line); keep onscreen ≥ 2s
 *
 * Renders a line series as an SVG polyline. Data in, no invented metrics.
 */
import React from "react";

export interface NIDataGraphicProps {
  /** Y samples, any range; normalized to the viewport internally. */
  series: number[];
  width?: number;
  height?: number;
  /** "green" = white grid + NI Green trace; "mono" = all white. */
  colorway?: "green" | "mono";
  /** Draw-in animation on mount. */
  animate?: boolean;
}

export function NIDataGraphic({
  series,
  width = 720,
  height = 180,
  colorway = "green",
  animate = true,
}: NIDataGraphicProps) {
  const trace = colorway === "green" ? "var(--ni-green, #03B585)" : "#ffffff";

  const { points, length } = React.useMemo(() => {
    if (series.length < 2) return { points: "", length: 0 };
    const min = Math.min(...series);
    const max = Math.max(...series);
    const span = max - min || 1;
    const pad = 12;
    const pts = series.map((v, i) => {
      const x = (i / (series.length - 1)) * (width - pad * 2) + pad;
      const y = height - pad - ((v - min) / span) * (height - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return { points: pts.join(" "), length: width * 1.4 };
  }, [series, width, height]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="NI data graphic"
      style={{
        display: "block",
        width: "100%",
        background: "var(--ni-forest-green, #044123)",
        borderRadius: "var(--radius-lg, 16px)",
      }}
    >
      <g stroke="rgba(255,255,255,0.10)" strokeWidth={1}>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={0} y1={height * f} x2={width} y2={height * f} />
        ))}
      </g>
      <polyline
        points={points}
        fill="none"
        stroke={trace}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
        style={
          animate
            ? {
                strokeDasharray: length,
                strokeDashoffset: length,
                animation: "ni-draw 1.6s var(--ease-brand, ease) forwards",
              }
            : undefined
        }
      />
      <style>{`@keyframes ni-draw { to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) {
          polyline { animation: none !important; stroke-dashoffset: 0 !important; } }`}</style>
    </svg>
  );
}

export default NIDataGraphic;
